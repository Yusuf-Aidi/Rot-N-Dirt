import Link from 'next/link'
import Photo from '@/components/Photo'
import { PRODUCTS, rp } from '@/lib/data'

export default function Home() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <section id="lookbook" className="relative h-[88vh] w-full overflow-hidden border-b border-line">
        {/* Background Foto Asli dari folder public/ */}
        <img
          src="/hero.jpg"
          alt="Rot N Dirt Lookbook"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-50 grayscale-[20%] transition-transform duration-700 hover:scale-105"
        />
        {/* Overlay Gelap Gradien biar teks tajam */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0F] via-[#0D0D0F]/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0F]/90 via-[#0D0D0F]/25 to-transparent" />

        {/* Teks Hero */}
        <div className="wrap relative z-10 flex h-full flex-col justify-end pb-16">
          <span className="mb-4 inline-flex w-fit items-center gap-2 border border-white/20 bg-black/50 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-200 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#EAB308]" />
            TEGAL, IDN // DROP 01
          </span>

          <h1 className="max-w-4xl text-5xl font-bold uppercase leading-[0.92] tracking-tight text-white md:text-7xl">
            It's Not About
            <br />
            Cleanliness,
            <br />
            <span className="text-zinc-400">But Attitude.</span>
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="#shop"
              className="inline-flex w-fit items-center gap-2 bg-white px-7 py-3 text-xs font-bold uppercase tracking-widest text-black transition hover:bg-[#EAB308] hover:text-black"
            >
              SHOP COLLECTION →
            </Link>
            <a
              href="https://www.instagram.com/rotndirt/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center border border-white/40 bg-black/50 px-7 py-3 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-sm transition hover:bg-white hover:text-black"
            >
              @rotndirt
            </a>
          </div>
        </div>
      </section>

      {/* 2. TICKER / RUNNING TEXT */}
      <div className="overflow-hidden border-b border-line py-2 font-mono text-xs">
        <div className="ticker flex gap-8 whitespace-nowrap">
          {[0, 1].map((k) => (
            <span key={k} aria-hidden={k > 0}>
              FREE LOCAL DELIVERY KOTA TEGAL • NATIONWIDE SHIPPING VIA JNE • FREE LOCAL DELIVERY KOTA TEGAL • NATIONWIDE SHIPPING VIA JNE •
            </span>
          ))}
        </div>
      </div>

      {/* 3. KATALOG PRODUK (#shop) */}
      <section id="shop" className="wrap scroll-mt-24 py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Archive // Drop 01
            </p>
            <h2 className="mt-1 text-3xl font-bold uppercase">Baru datang</h2>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {PRODUCTS.map((p) => (
            <Link
              key={p.slug}
              href={`/product/${p.slug}`}
              className="group block overflow-hidden border border-line bg-surface transition hover:border-zinc-500"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                <img
                  src={p.image || p.images?.[0]}
                  alt={p.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {p.images?.[1] && (
                  <img
                    src={p.images[1]}
                    alt={`${p.name} tampak belakang`}
                    className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                )}
              </div>
              <div className="space-y-1 p-3 text-sm">
                <p className="font-medium text-ink">{p.name}</p>
                <p className="font-mono text-muted">{rp(p.price)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. GALERI / LOOKBOOK TAMBAHAN */}
      <section className="wrap border-t border-line py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Culture // Community
            </p>
            <h2 className="mt-1 text-2xl font-bold uppercase md:text-3xl">
              Street & Skate Archive
            </h2>
          </div>
          <a
            href="https://www.instagram.com/rotndirt/"
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs uppercase text-muted underline underline-offset-4 hover:text-ink"
          >
            Follow IG →
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          <div className="group aspect-[4/5] overflow-hidden border border-line bg-surface">
            <img src="/hero.jpg" alt="Rot N Dirt Crew" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
          <div className="group aspect-[4/5] overflow-hidden border border-line bg-surface">
            <img src="/Lalat.jpg" alt="Rot N Dirt Lalat" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
          <div className="group aspect-[4/5] overflow-hidden border border-line bg-surface">
            <img src="/Long.jpg" alt="Rot N Dirt Longsleeve" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
          {/* Tambahan foto baru tinggal copy blok ini */}
          <div className="group aspect-[4/5] overflow-hidden border border-line bg-surface">
            <img src="/SK.jpg" alt="Rot N Dirt Lookbook 2" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
          <div className="group aspect-[4/5] overflow-hidden border border-line bg-surface">
            <img src="/SK1.jpg" alt="Rot N Dirt Lookbook 3" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
          <div className="group aspect-[4/5] overflow-hidden border border-line bg-surface">
            <img src="/SK2.jpg" alt="Rot N Dirt Lookbook 4" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
        </div>
      </section>
    </>
  )
}
