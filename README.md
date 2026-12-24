# Toko streetwear
Jalankan: `npm install && npm run dev`. Ganti BRAND, WA, produk, dan tarif di `lib/data.js`.

## Design system
| Token | Nilai |
|---|---|
| bg / surface / line | #0D0D0F / #16161A / #27272A (1px) |
| ink / muted / badge / wa | #F4F4F5 / #A1A1AA / #3F3F46 / #22C55E |
| Font | Space Grotesk (judul), Plus Jakarta Sans (isi), JetBrains Mono (harga) |
| Radius | rounded-sm |

Komponen: Navbar, CartDrawer, Photo, Providers (state keranjang), .btn, .badge, .input

## Layout frame Figma
| Frame | Desktop 1440 | Mobile 390 |
|---|---|---|
| 01 Home | navbar, hero 80vh, ticker, grid 4 kolom, footer | menu baris kedua, grid 2 kolom |
| 02 PDP | galeri 60% + info 40% (sticky) | 1 kolom |
| 03 Cart | drawer kanan 448px | layar penuh |
| 04 Checkout | form 60% + ringkasan 40% | 1 kolom |

## Skema Supabase (usulan)
- products(id, slug, name, price int, material)
- variants(id, product_id, color, size, stock int, image_url)
- orders(id, nama, wa, alamat, kota, kurir, ongkir int, total int, status, created_at)
- order_items(order_id, variant_id, qty int, price int)

Aktifkan RLS. Harga, ongkir, dan total wajib dihitung ulang di server, karena data browser bisa diubah pembeli.
