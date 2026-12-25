'use client'
import Link from 'next/link'
import {useCart} from './Providers'
import {BRAND} from '@/lib/data'
export default function Navbar(){
 const {count,setOpen}=useCart()
 return <header className="sticky top-0 z-30 border-b border-line bg-bg">
  <nav className="wrap flex flex-wrap items-center justify-between gap-y-3 py-4">
   <Link href="/" className="font-display text-xl font-bold">{<img
  src="/Logo.jpg"
  alt="rnd®"
  className="h-14 w-auto object-contain scale-150 origin-left"
/>}</Link>
   <div className="order-3 flex w-full justify-between gap-8 text-xs md:order-none md:w-auto">
    {[['SHOP','/#shop'],['LOOKBOOK','/#lookbook'],['COLLECTIONS','/#shop'],['ABOUT','/#about']].map(([t,h])=><Link key={t} href={h} className="hover:text-muted">{t}</Link>)}
   </div>
   <div className="flex gap-4 text-sm"><Link href="/#shop" aria-label="Cari produk">⌕ Cari</Link>
    <button onClick={()=>setOpen(true)}>Keranjang [{count}]</button></div>
  </nav></header>
}
