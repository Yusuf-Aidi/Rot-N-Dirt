'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/components/Providers'
import { CITIES, JNE, WA, rp } from '@/lib/data'

const SHEET_URL =
  'https://script.google.com/macros/s/AKfycbxjitWzJISWGf57iM61k-RxuUztvbunQrZFg9-cSfMlmDu6dMGIOcVIuXWNZXH8G_rX/exec'

export default function Checkout() {
  const router = useRouter()
  const { items, subtotal, clear } = useCart()
  const [f, setF] = useState({ nama: '', wa: '', alamat: '', kota: '' })
  const [svc, setSvc] = useState('REG')
  const [msg, setMsg] = useState('')
  const [loading, setLoading] = useState(false)

  const local = f.kota === 'Kota Tegal'
  const ship = !f.kota ? null : local ? 0 : JNE.find((j) => j.id === svc).cost
  const total = subtotal + (ship || 0)
  const bind = (k) => ({
    id: k,
    required: true,
    value: f[k],
    onChange: (e) => setF({ ...f, [k]: e.target.value }),
    className: 'input',
  })

  async function submit(e) {
    e.preventDefault()
    if (!local) {
      return setMsg(
        'Pembayaran JNE belum tersambung. Hubungkan payment gateway di sini.'
      )
    }

    setLoading(true)
    const daftarPesanan = items
      .map((i) => `${i.name} (${i.color}, ${i.size}) x${i.qty}`)
      .join(', ')

    // 1. Kirim data ke Google Sheets
    try {
      await fetch(SHEET_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nama: f.nama,
          wa: f.wa,
          alamat: `${f.alamat}, ${f.kota}`,
          pengiriman: 'Kurir Lokal Kota Tegal (Rp 0)',
          pesanan: daftarPesanan,
          total: total,
          items: items.map((i) => ({
            name: i.name,
            size: i.size,
            qty: i.qty,
          })),
        }),
      })
    } catch (err) {
      console.error('Gagal mencatat ke Sheets:', err)
    }

    // 2. Siapkan pesan & buka WhatsApp
    const text = [
      'Halo, saya mau pesan:',
      ...items.map(
        (i) => `- ${i.name} (${i.color}, ${i.size}) x${i.qty} = ${rp(i.price * i.qty)}`
      ),
      `Ongkir: Rp 0`,
      `Total: ${rp(total)}`,
      `Nama: ${f.nama}`,
      `No. WA: ${f.wa}`,
      `Alamat: ${f.alamat}, ${f.kota}`,
    ].join('\n')

    window.open(
      `https://wa.me/${WA}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener'
    )

    // 3. Reset keranjang jadi [0] & pindah ke halaman awal
    if (clear) clear()
    setLoading(false)
    router.push('/')
  }

  return (
    <form
      onSubmit={submit}
      className="wrap grid gap-10 py-10 md:grid-cols-[3fr_2fr]"
    >
      <div className="space-y-4">
        <h1 className="text-4xl">Checkout</h1>
        <label className="block text-sm" htmlFor="nama">
          Nama Lengkap
          <input {...bind('nama')} autoComplete="name" />
        </label>
        <label className="block text-sm" htmlFor="wa">
          Nomor WhatsApp
          <input
            {...bind('wa')}
            type="tel"
            pattern="(\+?62|0)8[0-9]{7,12}"
            placeholder="08xxxxxxxxxx"
          />
        </label>
        <label className="block text-sm" htmlFor="alamat">
          Alamat Lengkap
          <textarea {...bind('alamat')} rows="3" />
        </label>
        <label className="block text-sm" htmlFor="kota">
          Kota / Kabupaten
          <select {...bind('kota')}>
            <option value="">Pilih kota / kabupaten</option>
            {CITIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        {local && (
          <p className="border border-wa p-3 text-sm text-wa">
            Area Lokal: Kota Tegal (Pengiriman Langsung / Free Ongkir)
          </p>
        )}
        {f.kota && !local && (
          <fieldset className="space-y-2">
            <legend className="mb-2 text-sm">Layanan JNE</legend>
            {JNE.map((j) => (
              <label
                key={j.id}
                className={
                  'flex justify-between border p-3 text-sm ' +
                  (svc === j.id ? 'border-ink' : 'border-line')
                }
              >
                <span>
                  <input
                    type="radio"
                    name="jne"
                    checked={svc === j.id}
                    onChange={() => setSvc(j.id)}
                    className="mr-2"
                  />
                  JNE {j.id} ({j.eta})
                </span>
                <span className="font-mono">{rp(j.cost)}</span>
              </label>
            ))}
          </fieldset>
        )}
      </div>
      <aside className="h-fit space-y-3 border border-line bg-surface p-5 text-sm">
        <h2 className="text-xl">Ringkasan pesanan</h2>
        {items.map((i) => (
          <p
            key={i.slug + i.size + i.color}
            className="flex justify-between gap-3"
          >
            <span>
              {i.name} ({i.size}) ×{i.qty}
            </span>
            <span className="font-mono">{rp(i.price * i.qty)}</span>
          </p>
        ))}
        {!items.length && (
          <p className="text-muted">Keranjang masih kosong.</p>
        )}
        <p className="flex justify-between border-t border-line pt-3">
          <span>Subtotal</span>
          <span>{rp(subtotal)}</span>
        </p>
        <p className="flex justify-between">
          <span>Ongkos kirim</span>
          <span>{ship === null ? 'Pilih kota dulu' : rp(ship)}</span>
        </p>
        <p className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span>{rp(total)}</span>
        </p>
        <button
          disabled={!items.length || !f.kota || loading}
          className={'btn ' + (local ? '!bg-wa' : '')}
        >
          {loading
            ? 'Memproses pesanan...'
            : local
            ? 'Pesan via WhatsApp (Kota Tegal)'
            : 'Lanjut Pembayaran (JNE)'}
        </button>
        {msg && !local && (
          <p role="status" className="text-muted">
            {msg}
          </p>
        )}
      </aside>
    </form>
  )
}
