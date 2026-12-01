import { useLoaderData } from 'react-router-dom'
import FilterBar from '../components/FilterBar'

function CatalogPage() {
  const { categories, subCategoryOptions, brandOptions, selection, products } = useLoaderData()

  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="text-3xl font-bold text-slate-800">Product Catalog</h1>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <FilterBar
          categories={categories}
          subCategoryOptions={subCategoryOptions}
          brandOptions={brandOptions}
          selection={selection}
        />
      </div>

      {/* Temporary product list. Replaced by the breadcrumb and product grid in the next step. */}
      <div className="mt-6 text-sm text-slate-700">
        <p className="font-semibold">Products ({products.length})</p>
        <p>{products.map((p) => p.name).join(', ')}</p>
      </div>
    </main>
  )
}

export default CatalogPage
