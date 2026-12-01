import { formatRupiah } from '../utils/formatCurrency'

// The dummy data has no images, so each card gets a colored cover per category.
const COVER_STYLES = {
  Electronics: 'from-indigo-500 to-sky-400',
  Apparel: 'from-rose-500 to-amber-400',
}
const DEFAULT_COVER = 'from-slate-500 to-slate-400'

function ProductCard({ product }) {
  const cover = COVER_STYLES[product.categoryName] ?? DEFAULT_COVER

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div
        className={`flex aspect-4/3 items-center justify-center bg-linear-to-br ${cover}`}
        aria-hidden="true"
      >
        <span className="text-4xl font-bold text-white/90">{product.brandName.charAt(0)}</span>
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-xs font-medium tracking-wide text-slate-500 uppercase">
          {product.brandName} · {product.subCategoryName}
        </p>
        <h3 className="font-semibold text-slate-800">{product.name}</h3>
        <p className="mt-auto pt-2 text-lg font-bold text-indigo-600">
          {formatRupiah(product.price)}
        </p>
      </div>
    </article>
  )
}

export default ProductCard
