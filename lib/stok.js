export const SHEET_URL =
  'https://script.google.com/macros/s/AKfycbzk4k6MlIzSZBISqwjp2yBUu8cBDngBwGVpo_CdFhW4TF1WBhoxm724j2XoRR9SiZnN/exec'

export async function getStokProduk() {
  try {
    const res = await fetch(SHEET_URL, { cache: 'no-store' })
    const json = await res.json()
    if (json.status === 'success') return json.produk
    return []
  } catch (err) {
    console.error('Gagal ambil stok:', err)
    return []
  }
}
