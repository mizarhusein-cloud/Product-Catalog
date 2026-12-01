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

  return (
    <div className="grid gap-4 sm:grid-cols-3">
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
    </div>
  )
}

export default FilterBar
