'use client'
import ProductGallery from '@/components/ProductGallery'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useCart } from '@/components/Providers'
import { PRODUCTS, SIZES, SWATCH, rp } from '@/lib/data'
import { getStokProduk } from '@/lib/stok'

export default function Product() {
  const { slug } = useParams()
  const p = PRODUCTS.find((x) => x.slug === slug)
  const { add } = useCart()

  const [size, setSize] = useState('')
  const [color, setColor] = useState(p?.colors[0])
  const [guide, setGuide] = useState(false)
  const [stokMap, setStokMap] = useState(null) // null = masih loading / belum ada di sheet

  useEffect(() => {
    if (!p) return
    getStokProduk().then((list) => {
      const found = list.find(
        (item) => item.nama.toLowerCase() === p.name.toLowerCase()
      )
      if (found) setStokMap(found.stok)
    })
  }, [p])

  if (!p) {
    return (
      <p className="wrap py-20">
        Produk tidak ditemukan.{' '}
        <Link href="/#shop" className="underline">
          Lihat semua produk
        </Link>
      </p>
    )
  }

  // Hitung total stok jika data dari Google Sheets sudah masuk
  const totalStok = stokMap
    ? Object.values(stokMap).reduce((sum, val) => sum + (Number(val) || 0), 0)
    : null
  const semuaHabis = totalStok === 0

  return (
    <div className="wrap grid gap-8 py-8 md:grid-cols-[3fr_2fr]">
      <ProductGallery images={p.images || []} name={p.name} />
      <div className="h-fit space-y-6 md:sticky md:top-24">
        <p className="text-xs text-muted">
          <Link href="/">Beranda</Link> / <Link href="/#shop">Shop</Link> /{' '}
          {p.name}
        </p>
        <h1 className="text-4xl">{p.name}</h1>

        <div className="flex items-center gap-3">
          <p className="font-mono text-xl">{rp(p.price)}</p>
          {totalStok !== null && (
            <span
              className={`rounded-sm border px-2 py-0.5 font-mono text-[10px] uppercase ${
                semuaHabis
                  ? 'border-red-500/40 text-red-500'
                  : 'border-wa/40 text-wa'
              }`}
            >
              {semuaHabis ? 'Stok Habis' : `Stok Tersedia (${totalStok})`}
            </span>
          )}
        </div>

        <div>
          <p className="mb-2 text-sm">Warna: {color}</p>
          <div className="flex gap-2">
            {p.colors.map((c) => (
              <button
                key={c}
                aria-label={c}
                aria-pressed={c === color}
                onClick={() => setColor(c)}
                style={{ background: SWATCH[c] }}
                className={
                  'h-9 w-9 border-2 ' +
                  (c === color ? 'border-ink' : 'border-badge')
                }
              />
            ))}
          </div>
        </div>

        <div>
          <div className="mb-2 flex justify-between text-sm">
            <span>Ukuran</span>
            <button className="underline" onClick={() => setGuide(!guide)}>
              Size Guide
            </button>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {SIZES.map((s) => {
              const sisa = stokMap ? stokMap[s] : null
              const habisDariSheet = sisa !== null && sisa <= 0
              const habis = habisDariSheet || !p.stock.includes(s)

              return (
                <button
                  key={s}
                  disabled={habis}
                  aria-pressed={s === size}
                  onClick={() => setSize(s)}
                  className={
                    'border py-2.5 text-sm transition disabled:cursor-not-allowed disabled:text-badge disabled:line-through ' +
                    (s === size
                      ? 'border-ink bg-ink text-bg'
                      : 'border-line hover:border-ink')
                  }
                >
                  <div>{s}</div>
                  {sisa !== null && (
                    <div className="font-mono text-[10px] opacity-70">
                      {habisDariSheet ? 'Habis' : sisa}
                    </div>
                  )}
                </button>
              )
            })}
          </div>
          {guide && (
            <p className="mt-3 border border-line p-3 font-mono text-xs text-muted">
              Contoh lebar × panjang (cm): S 56×66, M 59×68, L 62×70, XL 65×72,
              XXL 68×74
            </p>
          )}
        </div>

        <button
          className="btn"
          disabled={!size || semuaHabis}
          onClick={() =>
            add({ slug: p.slug, name: p.name, price: p.price, size, color })
          }
        >
          {semuaHabis
            ? 'STOK HABIS'
            : size
            ? 'ADD TO CART'
            : 'Pilih ukuran dulu'}
        </button>

        <p className="text-sm text-muted">{p.material}</p>
        <p className="border-t border-line pt-4 text-sm text-muted">
          Kota Tegal diantar langsung, gratis ongkir. Luar kota dikirim via JNE.
        </p>
      </div>
    </div>
  )
}
