import { redirect } from 'react-router-dom'
import { fetchCatalog } from '../api/catalogApi'

/** URL search param keys. They match the `name` attributes of the selects. */
export const FILTER_KEYS = {
  category: 'category',
  subCategory: 'subcategory',
  brand: 'brand',
}

/**
 * Resolves the selected filters from the URL.
 * Each level is only valid if it belongs to the level above it,
 * e.g. `?category=C1&subcategory=S3` drops S3 because it is an Apparel sub-category.
 */
function resolveSelection(searchParams, { categories, subCategories, brands }) {
  const category =
    categories.find((c) => c.id === searchParams.get(FILTER_KEYS.category)) ?? null

  const subCategory = category
    ? subCategories.find(
        (s) =>
          s.id === searchParams.get(FILTER_KEYS.subCategory) && s.categoryId === category.id,
      ) ?? null
    : null

  const brand = subCategory
    ? brands.find(
        (b) => b.id === searchParams.get(FILTER_KEYS.brand) && b.subCategoryId === subCategory.id,
      ) ?? null
    : null

  return { category, subCategory, brand }
}

/** Returns true when the URL holds a filter value that is missing or invalid in `selection`. */
function hasInvalidParams(searchParams, selection) {
  return [
    [FILTER_KEYS.category, selection.category],
    [FILTER_KEYS.subCategory, selection.subCategory],
    [FILTER_KEYS.brand, selection.brand],
  ].some(([key, item]) => searchParams.get(key) !== (item?.id ?? null))
}

function buildSearch(selection) {
  const params = new URLSearchParams()
  if (selection.category) params.set(FILTER_KEYS.category, selection.category.id)
  if (selection.subCategory) params.set(FILTER_KEYS.subCategory, selection.subCategory.id)
  if (selection.brand) params.set(FILTER_KEYS.brand, selection.brand.id)
  const search = params.toString()
  return search ? `?${search}` : ''
}

/**
 * Loader for the catalog page.
 * The URL is the single source of truth: everything the page shows is derived from it here.
 */
export async function catalogLoader({ request }) {
  const url = new URL(request.url)
  const catalog = await fetchCatalog()
  const { categories, subCategories, brands, products } = catalog

  const selection = resolveSelection(url.searchParams, catalog)

  // Clean up the URL if it contains invalid or mismatched filter values.
  if (hasInvalidParams(url.searchParams, selection)) {
    throw redirect(`${url.pathname}${buildSearch(selection)}`)
  }

  const subCategoryOptions = selection.category
    ? subCategories.filter((s) => s.categoryId === selection.category.id)
    : []

  const brandOptions = selection.subCategory
    ? brands.filter((b) => b.subCategoryId === selection.subCategory.id)
    : []

  // Brands that match the deepest selected filter. `null` means "no filter".
  let allowedBrandIds = null
  if (selection.brand) {
    allowedBrandIds = new Set([selection.brand.id])
  } else if (selection.subCategory) {
    allowedBrandIds = new Set(brandOptions.map((b) => b.id))
  } else if (selection.category) {
    const subCategoryIds = new Set(subCategoryOptions.map((s) => s.id))
    allowedBrandIds = new Set(
      brands.filter((b) => subCategoryIds.has(b.subCategoryId)).map((b) => b.id),
    )
  }

  const brandById = new Map(brands.map((b) => [b.id, b]))
  const subCategoryById = new Map(subCategories.map((s) => [s.id, s]))
  const categoryById = new Map(categories.map((c) => [c.id, c]))

  const filteredProducts = products
    .filter((p) => allowedBrandIds === null || allowedBrandIds.has(p.brandId))
    .map((p) => {
      const brand = brandById.get(p.brandId)
      const subCategory = subCategoryById.get(brand.subCategoryId)
      const category = categoryById.get(subCategory.categoryId)
      return {
        ...p,
        brandName: brand.name,
        subCategoryName: subCategory.name,
        categoryName: category.name,
      }
    })

  return {
    categories,
    subCategoryOptions,
    brandOptions,
    selection,
    products: filteredProducts,
  }
}
