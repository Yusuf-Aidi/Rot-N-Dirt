import './globals.css'
import {Space_Grotesk,Plus_Jakarta_Sans,JetBrains_Mono} from 'next/font/google'
import Providers from '@/components/Providers'
import Navbar from '@/components/Navbar'
import CartDrawer from '@/components/CartDrawer'
import {BRAND,WA} from '@/lib/data'
const d = Space_Grotesk({ subsets: ['latin'], variable: '--display' })
const b = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--body' })
const m = JetBrains_Mono({ subsets: ['latin'], variable: '--mono' })
export const metadata={title:BRAND}
export default function Layout({children}){
 return <html lang="id" className={`${d.variable} ${b.variable} ${m.variable}`}><body><Providers>
  <Navbar/><main>{children}</main><CartDrawer/>
  <footer id="about" className="border-t border-line"><div className="wrap grid gap-8 py-12 text-sm text-muted md:grid-cols-3">
   <div><h2 className="text-ink">{BRAND}</h2><p>Streetwear potongan boxy dari Tegal.</p></div>
   <div className="flex flex-col gap-2"><a href="/#shop">Belanja</a><a href={`https://wa.me/${WA}`}>WhatsApp</a><a href="https://instagram.com/namabrand">Instagram</a></div>
   <p>Gratis antar di Kota Tegal. Luar kota dikirim via JNE.</p>
  </div></footer>
 </Providers></body></html>
}
