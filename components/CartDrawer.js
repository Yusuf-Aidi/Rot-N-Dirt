'use client'
import Link from 'next/link'
import {AnimatePresence,motion,MotionConfig} from 'framer-motion'
import {useCart} from './Providers'
import {rp} from '@/lib/data'
export default function CartDrawer(){
 const {items,change,subtotal,open,setOpen,key}=useCart()
 return <MotionConfig reducedMotion="user"><AnimatePresence>{open&&<>
  <motion.div key="bg" className="fixed inset-0 z-40 bg-black/70" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setOpen(false)}/>
  <motion.aside key="panel" role="dialog" aria-label="Keranjang" className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-line bg-surface"
   initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{type:'tween',duration:.25}}>
   <div className="flex justify-between border-b border-line p-5"><h2>Keranjang</h2><button onClick={()=>setOpen(false)}>Tutup ✕</button></div>
   <ul className="flex-1 overflow-auto px-5">
    {!items.length&&<li className="py-8 text-muted">Keranjang masih kosong. Pilih produk dulu, yuk.</li>}
    {items.map(i=><li key={key(i)} className="flex justify-between gap-4 border-b border-line py-4 text-sm">
     <div><p>{i.name}</p><p className="text-muted">{i.color} / {i.size}</p><p className="font-mono">{rp(i.price*i.qty)}</p></div>
     <div className="flex h-9 items-center border border-line"><button aria-label="Kurangi" className="px-3" onClick={()=>change(i,-1)}>−</button>{i.qty}<button aria-label="Tambah" className="px-3" onClick={()=>change(i,1)}>+</button></div>
    </li>)}
   </ul>
   <div className="space-y-4 border-t border-line p-5"><p className="flex justify-between"><span>Subtotal</span><b className="font-mono">{rp(subtotal)}</b></p>
    {items.length>0&&<Link href="/checkout" className="btn" onClick={()=>setOpen(false)}>PROCEED TO CHECKOUT</Link>}</div>
  </motion.aside></>}</AnimatePresence></MotionConfig>
}
