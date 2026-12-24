'use client'
import { useState, useRef } from 'react'

export default function ProductGallery({ images = [], name = 'Produk' }) {
  const [active, setActive] = useState(0)
  const trackRef = useRef(null)

  const goTo = (index) => {
    const next = (index + images.length) % images.length
    setActive(next)
    if (trackRef.current) {
      trackRef.current.scrollTo({
        left: next * trackRef.current.clientWidth,
        behavior: 'smooth',
      })
    }
  }

  const handleScroll = () => {
    if (!trackRef.current) return
    const { scrollLeft, clientWidth } = trackRef.current
    const idx = Math.round(scrollLeft / clientWidth)
    if (idx !== active) setActive(idx)
  }

  if (!images.length) {
    return (
      <div className="flex aspect-[4/5] w-full items-center justify-center border border-line bg-surface font-mono text-xs text-muted">
        Belum ada foto produk
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {/* Area Slider Utama (bisa swipe di HP & klik panah di desktop) */}
      <div className="group relative overflow-hidden border border-line bg-surface">
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((src, i) => (
            <div key={i} className="aspect-[4/5] w-full shrink-0 snap-center">
              <img
                src={src}
                alt={`${name} - foto ${i + 1}`}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Tombol Kiri / Kanan */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              aria-label="Foto sebelumnya"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/20 bg-black/60 text-ink backdrop-blur-sm transition hover:bg-ink hover:text-bg"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              aria-label="Foto berikutnya"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/20 bg-black/60 text-ink backdrop-blur-sm transition hover:bg-ink hover:text-bg"
            >
              ›
            </button>
            <div className="absolute bottom-3 right-3 border border-white/15 bg-black/60 px-2.5 py-1 font-mono text-[11px] text-ink backdrop-blur-sm">
              {active + 1} / {images.length}
            </div>
          </>
        )}
      </div>

      {/* Baris Thumbnail di Bawah */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
          {images.map((src, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              className={`aspect-square overflow-hidden border transition ${
                active === i
                  ? 'border-ink opacity-100'
                  : 'border-line opacity-50 hover:opacity-90'
              }`}
            >
              <img
                src={src}
                alt={`Thumbnail ${i + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}