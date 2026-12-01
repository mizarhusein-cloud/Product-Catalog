import { useNavigation, useSearchParams } from 'react-router-dom'
import { FILTER_KEYS } from '../routes/catalogLoader'
import FilterSelect from './FilterSelect'

/**
 * Cascading filters: Category -> Sub-Category -> Brand.
 * The selects never hold their own state. Changing one only updates the URL,
 * which re-runs the loader and gives back fresh options and products.
 */
function FilterBar({ categories, subCategoryOptions, brandOptions, selection }) {
  const [, setSearchParams] = useSearchParams()
  const navigation = useNavigation()

  // While the loader runs, show the value the user just picked
  // instead of letting the select jump back to the old value.
  const pendingParams = navigation.location
    ? new URLSearchParams(navigation.location.search)
    : null

  const valueOf = (key, selectedItem) =>
    pendingParams ? (pendingParams.get(key) ?? '') : (selectedItem?.id ?? '')

  /**
   * Sets one filter and clears every filter below it,
   * e.g. a new category resets both sub-category and brand.
   */
  const updateFilter = (key, value) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      const order = [FILTER_KEYS.category, FILTER_KEYS.subCategory, FILTER_KEYS.brand]
      order.slice(order.indexOf(key)).forEach((k) => next.delete(k))
      if (value) next.set(key, value)
      return next
    })
  }

  /** Clears every filter: the URL goes back to "/" and the page to its initial state. */
  const resetFilters = () => setSearchParams(new URLSearchParams())

  const hasActiveFilter = Boolean(valueOf(FILTER_KEYS.category, selection.category))

  return (
    <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end">
      <FilterSelect
        id="filter-category"
        name="category"
        label="Main Category"
        placeholder="All categories"
        options={categories}
        value={valueOf(FILTER_KEYS.category, selection.category)}
        onChange={(value) => updateFilter(FILTER_KEYS.category, value)}
      />
      <FilterSelect
        id="filter-subcategory"
        name="subcategory"
        label="Sub-Category"
        placeholder="All sub-categories"
        options={subCategoryOptions}
        value={valueOf(FILTER_KEYS.subCategory, selection.subCategory)}
        onChange={(value) => updateFilter(FILTER_KEYS.subCategory, value)}
      />
      <FilterSelect
        id="filter-brand"
        name="brand"
        label="Brand"
        placeholder="All brands"
        options={brandOptions}
        value={valueOf(FILTER_KEYS.brand, selection.brand)}
        onChange={(value) => updateFilter(FILTER_KEYS.brand, value)}
      />
      <button
        type="button"
        onClick={resetFilters}
        disabled={!hasActiveFilter}
        className="rounded-lg border border-slate-300 bg-white px-4 py-2 font-medium text-slate-700 shadow-sm hover:bg-slate-100 focus:ring-2 focus:ring-indigo-200 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 sm:col-span-3 sm:justify-self-end lg:col-span-1"
      >
        Reset Filter
      </button>
    </div>
  )
}

export default FilterBar
