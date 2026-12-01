import { useNavigation } from 'react-router-dom'
import ProductCard from './ProductCard'

function ProductList({ title, products }) {
  const isLoading = useNavigation().state === 'loading'

  return (
    <section aria-labelledby="product-list-title" aria-busy={isLoading}>
      <div className="mb-4 flex items-baseline justify-between gap-2">
        <h2 id="product-list-title" className="text-xl font-semibold text-slate-800">
          {title}
        </h2>
        <p className="text-sm text-slate-500">
          {products.length} {products.length === 1 ? 'product' : 'products'}
        </p>
      </div>

      {products.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
          No products match the selected filters.
        </p>
      ) : (
        <ul
          className={`grid grid-cols-1 gap-4 transition-opacity sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 ${
            isLoading ? 'opacity-50' : ''
          }`}
        >
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default ProductList
