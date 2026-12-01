import { useLoaderData } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import FilterBar from '../components/FilterBar'
import ProductList from '../components/ProductList'

function CatalogPage() {
  const { categories, subCategoryOptions, brandOptions, selection, products } = useLoaderData()

  // The product list title follows the deepest selected filter.
  const listTitle =
    selection.brand?.name ??
    selection.subCategory?.name ??
    selection.category?.name ??
    'All Products'

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6">
        <header>
          <h1 className="text-3xl font-bold text-slate-800">Product Catalog</h1>
          <p className="mt-1 text-slate-500">
            Filter products by category, sub-category, and brand.
          </p>
        </header>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <FilterBar
            categories={categories}
            subCategoryOptions={subCategoryOptions}
            brandOptions={brandOptions}
            selection={selection}
          />
        </div>

        <Breadcrumb selection={selection} />

        <ProductList title={listTitle} products={products} />
      </main>
    </div>
  )
}

export default CatalogPage
