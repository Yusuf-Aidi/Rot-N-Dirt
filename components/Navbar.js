'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useCart } from '@/components/Providers'
import { PRODUCTS, rp } from '@/lib/data'

export default function Navbar() {
  const { items, setOpen } = useCart()
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  const totalQty = items.reduce((sum, i) => sum + i.qty, 0)

  // Otomatis fokus ke kotak ketik saat tombol Cari diklik
  useEffect(() => {
    if (searchOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [searchOpen])

  // Filter produk berdasarkan nama (huruf besar/kecil diabaikan)
  const hasilPencarian = query.trim()
    ? PRODUCTS.filter((p) =>
        p.name.toLowerCase().includes(query.trim().toLowerCase())
      )
    : []

  const tutupPencarian = () => {
    setSearchOpen(false)
    setQuery('')
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <img
            src="/Logo.jpg"
            alt="rnd®"
            className="h-8 w-auto origin-left scale-150 object-contain"
          />
        </Link>

        {/* Menu Tengah */}
        <nav className="hidden gap-8 text-xs tracking-widest md:flex">
          <Link href="/#shop">SHOP</Link>
          <Link href="/#lookbook">LOOKBOOK</Link>
          <Link href="/#collections">COLLECTIONS</Link>
          <Link href="/#about">ABOUT</Link>
        </nav>

        {/* Kanan: Cari & Keranjang */}
        <div className="flex items-center gap-5 text-sm">
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="hover:underline"
          >
            Cari
          </button>
          <button onClick={() => setOpen(true)} className="hover:underline">
            Keranjang [{totalQty}]
          </button>
        </div>
      </div>

      {/* Panel Pencarian (muncul saat tombol Cari diklik) */}
      {searchOpen && (
        <div className="border-t border-line bg-bg">
          <div className="wrap py-4">
            <div className="flex items-center gap-3 border-b border-ink pb-2">
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari produk (misal: Traims, Lerla, Gonggow)..."
                className="w-full bg-transparent text-sm outline-none"
              />
              <button
                onClick={tutupPencarian}
                className="text-xs text-muted hover:text-ink"
              >
                Tutup ✕
              </button>
            </div>

            {/* Hasil Pencarian */}
            {query.trim() !== '' && (
              <div className="mt-4">
                {hasilPencarian.length > 0 ? (
                  <ul className="divide-y divide-line">
                    {hasilPencarian.map((p) => (
                      <li key={p.slug}>
                        <Link
                          href={`/product/${p.slug}`}
                          onClick={tutupPencarian}
                          className="flex items-center gap-4 py-3 hover:bg-surface"
                        >
                          {p.images?.[0] && (
                            <img
                              src={p.images[0]}
                              alt={p.name}
                              className="h-14 w-14 object-cover"
                            />
                          )}
                          <div>
                            <p className="text-sm font-medium">{p.name}</p>
                            <p className="font-mono text-xs text-muted">
                              {rp(p.price)}
                            </p>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="py-4 text-center text-sm text-muted">
                    Tidak ada barang tersebut (“{query}”).
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
