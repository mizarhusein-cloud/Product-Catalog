import { useLoaderData } from 'react-router-dom'

// Temporary page to verify the loader output.
// The filters, breadcrumb, and product grid are built in the next steps.
function CatalogPage() {
  const { categories, subCategoryOptions, brandOptions, selection, products } = useLoaderData()

  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="text-3xl font-bold text-slate-800">Product Catalog</h1>

      <dl className="mt-6 grid gap-2 text-sm text-slate-700">
        <div>
          <dt className="font-semibold">Selection</dt>
          <dd data-testid="selection">
            {selection.category?.name ?? '-'} / {selection.subCategory?.name ?? '-'} /{' '}
            {selection.brand?.name ?? '-'}
          </dd>
        </div>
        <div>
          <dt className="font-semibold">Category options</dt>
          <dd>{categories.map((c) => c.name).join(', ')}</dd>
        </div>
        <div>
          <dt className="font-semibold">Sub-category options</dt>
          <dd>{subCategoryOptions.map((s) => s.name).join(', ') || '(empty)'}</dd>
        </div>
        <div>
          <dt className="font-semibold">Brand options</dt>
          <dd>{brandOptions.map((b) => b.name).join(', ') || '(empty)'}</dd>
        </div>
        <div>
          <dt className="font-semibold">Products ({products.length})</dt>
          <dd>{products.map((p) => p.name).join(', ')}</dd>
        </div>
      </dl>
    </main>
  )
}

export default CatalogPage
