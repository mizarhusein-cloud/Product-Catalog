import { Link } from 'react-router-dom'
import { FILTER_KEYS } from '../routes/catalogLoader'

/**
 * Builds the breadcrumb trail from the current selection.
 * Each crumb links to the URL that keeps only the filters up to that level.
 */
function buildCrumbs({ category, subCategory, brand }) {
  const crumbs = [{ label: 'All Products', to: '/' }]
  const params = new URLSearchParams()

  const levels = [
    [FILTER_KEYS.category, category],
    [FILTER_KEYS.subCategory, subCategory],
    [FILTER_KEYS.brand, brand],
  ]

  for (const [key, item] of levels) {
    if (!item) break
    params.set(key, item.id)
    crumbs.push({ label: item.name, to: `/?${params.toString()}` })
  }

  return crumbs
}

function Breadcrumb({ selection }) {
  const crumbs = buildCrumbs(selection)

  return (
    <nav className="product-breadcrumb" aria-label="breadcrumb">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1
          return (
            <li key={crumb.to} className="flex items-center gap-1">
              {index > 0 && (
                <span aria-hidden="true" className="text-slate-300">
                  /
                </span>
              )}
              {isLast ? (
                <span aria-current="page" className="font-medium text-slate-800">
                  {crumb.label}
                </span>
              ) : (
                <Link to={crumb.to} className="hover:text-indigo-600 hover:underline">
                  {crumb.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default Breadcrumb
