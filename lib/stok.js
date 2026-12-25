export const SHEET_URL =
  'https://script.google.com/macros/s/AKfycbyExxAAB03ZDIRemhwZ_FrW9q-RzAlJzPO_WIpFnQN0iv2HzNi151JUMsU7UjyjLG25/exec'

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
