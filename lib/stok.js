export const SHEET_URL =
  'https://script.google.com/macros/s/AKfycbxjitWzJISWGf57iM61k-RxuUztvbunQrZFg9-cSfMlmDu6dMGIOcVIuXWNZXH8G_rX/exec'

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
