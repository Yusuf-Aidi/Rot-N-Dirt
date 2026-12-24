'use client'
import ProductGallery from '@/components/ProductGallery'
import {useState} from 'react'
import Link from 'next/link'
import {useParams} from 'next/navigation'
import {useCart} from '@/components/Providers'
import {PRODUCTS,SIZES,SWATCH,rp} from '@/lib/data'
export default function Product(){
 const {slug}=useParams(),p=PRODUCTS.find(x=>x.slug===slug),{add}=useCart()
 ,[size,setSize]=useState(''),[color,setColor]=useState(p?.colors[0]),[guide,setGuide]=useState(false)
 if(!p)return <p className="wrap py-20">Produk tidak ditemukan. <Link href="/#shop" className="underline">Lihat semua produk</Link></p>
 return <div className="wrap grid gap-8 py-8 md:grid-cols-[3fr_2fr]">
  <ProductGallery images={p.images || []} name={p.name} />
  <div className="h-fit space-y-6 md:sticky md:top-24">
   <p className="text-xs text-muted"><Link href="/">Beranda</Link> / <Link href="/#shop">Shop</Link> / {p.name}</p>
   <h1 className="text-4xl">{p.name}</h1><p className="font-mono text-xl">{rp(p.price)}</p>
   <div><p className="mb-2 text-sm">Warna: {color}</p><div className="flex gap-2">{p.colors.map(c=><button key={c} aria-label={c} aria-pressed={c===color} onClick={()=>setColor(c)} style={{background:SWATCH[c]}} className={'h-9 w-9 border-2 '+(c===color?'border-ink':'border-badge')}/>)}</div></div>
   <div><div className="mb-2 flex justify-between text-sm"><span>Ukuran</span><button className="underline" onClick={()=>setGuide(!guide)}>Size Guide</button></div>
    <div className="grid grid-cols-5 gap-2">{SIZES.map(s=><button key={s} disabled={!p.stock.includes(s)} aria-pressed={s===size} onClick={()=>setSize(s)} className={'border py-3 text-sm disabled:text-badge disabled:line-through '+(s===size?'border-ink bg-ink text-bg':'border-line')}>{s}</button>)}</div>
    {guide&&<p className="mt-3 border border-line p-3 font-mono text-xs text-muted">Contoh lebar × panjang (cm): S 56×66, M 59×68, L 62×70, XL 65×72, XXL 68×74</p>}</div>
   <button className="btn" disabled={!size} onClick={()=>add({slug:p.slug,name:p.name,price:p.price,size,color})}>{size?'ADD TO CART':'Pilih ukuran dulu'}</button>
   <p className="text-sm text-muted">{p.material}</p>
   <p className="border-t border-line pt-4 text-sm text-muted">Kota Tegal diantar langsung, gratis ongkir. Luar kota dikirim via JNE.</p>
  </div></div>
}
