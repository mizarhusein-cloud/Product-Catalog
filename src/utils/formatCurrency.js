const rupiahFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

/** Formats a number as Indonesian Rupiah, e.g. 25000000 -> "Rp 25.000.000". */
export function formatRupiah(amount) {
  return rupiahFormatter.format(amount)
}
