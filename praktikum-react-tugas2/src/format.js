// Contoh: 15000 -> "Rp 15.000"
export function formatRupiah(angka) {
  return 'Rp ' + Math.abs(angka).toLocaleString('id-ID');
}