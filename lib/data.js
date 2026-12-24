// GANTI di sini. Nanti PRODUCTS diambil dari Supabase.
export const BRAND='Rot N Dirt'
export const WA='6282314503474'
export const SIZES=['S','M','L','XL','XXL']
export const PRODUCTS = [
  {
    slug: 'heavyweight-boxy-hoodie',
    name: 'Heavyweight Boxy Hoodie',
    price: 349000,
    material: '400 GSM Cotton Fleece • Boxy Fit • Washed Black',
    colors: ['Hitam'],
    stock: ['S', 'M', 'L', 'XL'],
    image: '/hero.jpg',
    images: ['/hero.jpg', '/Logo.jpg'],
  },
  {
    slug: 'arsip-tee',
    name: 'Kaos Arsip Oversize "Lalat"',
    price: 179000,
    material: '24s Heavyweight Cotton • Plastisol Print • Oversize',
    colors: ['Hitam'],
    stock: ['M', 'L', 'XL'],
    image: '/Lalat.jpg',
    images: ['/Lalat.jpg', '/Rnd.jpg'],
  },
  {
    slug: 'longsleeve-rnd',
    name: 'Longsleeve RND Streetwear',
    price: 229000,
    material: '20s Cotton Combed • Drop Shoulder • Graphic Sleeve',
    colors: ['Hitam'],
    stock: ['S', 'M', 'L', 'XL'],
    image: '/Long.jpg',
    images: ['/Long.jpg', '/Logo.jpg'],
  },
  {
    slug: 'rnd-signature-tee',
    name: 'RND® Signature Tee',
    price: 169000,
    material: '24s Cotton Combed • Sablon Depan & Belakang',
    colors: ['Hitam'],
    stock: ['S', 'M', 'L', 'XL'],
    image: '/Rnd.jpg',
    images: ['/Rnd.jpg', '/hero.jpg'],
  },
]
export const SWATCH={Hitam:'#111113',Abu:'#71717A',Putih:'#F4F4F5',Olive:'#55603A',Cokelat:'#6B4A32'}
// Tarif CONTOH per kg, bukan tarif resmi JNE
export const JNE=[{id:'REG',eta:'2–3 hari',cost:18000},{id:'YES',eta:'1 hari',cost:32000},{id:'OKE',eta:'3–5 hari',cost:15000}]
export const CITIES=['Kota Tegal','Kabupaten Tegal','Brebes','Pemalang','Semarang','Jakarta','Bandung','Surabaya']
export const rp=n=>n?'IDR '+n.toLocaleString('id-ID'):'Rp 0'
