**Category Click → Product Display Flow**

**Overview:**
- This document explains what happens in the codebase when a user clicks a category in the UI and how products get fetched and rendered on the product listing page.

**Click Flow (Step-by-step):**

1. **UI Click:** User clicks a category link in the header or sidebar.
   - Files: [components/layout/MegaMenu/MegaMenu.tsx](components/layout/MegaMenu/MegaMenu.tsx), [components/product-listing/CategoryFacet/CategoryFacet.tsx](components/product-listing/CategoryFacet/CategoryFacet.tsx)

2. **Link generation:** The UI calls the helper `getCategoryLink(categoryCode, seoFriendlyUrl)` to build the route.
   - Files: [lib/helpers/uiHelpers.ts](lib/helpers/uiHelpers.ts) (via `uiHelpers()`), uses [lib/helpers/buildStorefrontUrls.ts](lib/helpers/buildStorefrontUrls.ts)

3. **Navigation:** The link (Next.js `Link` or `router.push`) navigates to `/category/[categoryCode]`.
   - Files: navigation is performed in the UI components above.

4. **Next.js routing → Page:** Next.js loads the page component at [src/pages/category/[categoryCode].tsx](src/pages/category/[categoryCode].tsx).

5. **Static props & category data (server):** `getStaticProps()` runs (at build or on-demand revalidation):
   - Calls `getCategoryTree()` to fetch category metadata for breadcrumbs and SEO.
   - Calls `productSearch()` to fetch initial product search results for that category.
   - Files: [src/pages/category/[categoryCode].tsx](src/pages/category/[categoryCode].tsx), [lib/api/operations.ts] (where `productSearch` is implemented)

6. **GraphQL Product Search:** The search uses the GraphQL `ProductSearch` query. Search parameters are created by `buildProductSearchParams()` (filters category by `categoryCode`).
   - Files: [lib/gql/queries/product-search.ts](lib/gql/queries/product-search.ts), [lib/helpers/buildProductSearchParams.ts](lib/helpers/buildProductSearchParams.ts)

7. **Props → Page Render:** The server-fetched results are returned as props to the Category page and used to render the initial view.

8. **Client hydration & react-query hook:** On the client the page calls `useGetSearchedProducts(searchParams, initialData)`.
   - This hook uses React Query and `makeGraphQLClient()` to run the same `ProductSearch` query if needed (see `hooks/queries/search/useGetSearchedProducts/useGetSearchedProducts.ts`).
   - Files: [hooks/queries/search/useGetSearchedProducts/useGetSearchedProducts.ts](hooks/queries/search/useGetSearchedProducts/useGetSearchedProducts.ts), [lib/gql/client/index.ts](lib/gql/client)

9. **Data extraction & mapping:** The page reads `productSearchResult?.items` (products), `facets`, `pageSize`, `pageCount`, and builds breadcrumbs and category facet data using getters.
   - Files: [src/pages/category/[categoryCode].tsx](src/pages/category/[categoryCode].tsx), getters in [lib/getters](lib/getters)

10. **Template rendering:** Data is passed into `ProductListingTemplate` which renders:
    - Breadcrumbs (`KiboBreadcrumbs`) and header
    - Left pane: `CategoryFacet` and `FacetList` (filters)
    - Product grid/list: maps `products` → `ProductCard` or `ProductCardListView` components
    - Pagination / Show more button
    - Files: [components/page-templates/ProductListingTemplate/ProductListingTemplate.tsx](components/page-templates/ProductListingTemplate/ProductListingTemplate.tsx)

11. **ProductCard rendering and actions:** For each product the template builds props using `productGetters` and passes them to `ProductCard`:
    - `productGetters` normalizes product fields (name, price, images, badge, etc.)
    - `useProductCardActions` handles add-to-cart, wishlist, quick view
    - Files: [components/product/ProductCard.tsx](components/product/ProductCard.tsx) (and `ProductCardListView`), [lib/getters/productGetters.ts](lib/getters)

12. **Interaction loop:** When the user sorts, filters or paginates:
    - URL query params are updated (via `router.push`) → `useGetSearchedProducts` refetches with new params → template re-renders with updated `products` and `facets`.

**Implementation Pointers / Tips:**
- If you want to fetch "all products" for a category, adjust the `pageSize` in the `productSearch` call or implement paginated fetching (increase `startIndex` until all items are retrieved). Beware backend limits on `pageSize`.
- Reuse `useGetSearchedProducts` so React Query caches results and handles refetching; server-side `getStaticProps` can seed `initialData` to avoid a blank initial render.

**Key files (quick reference):**
- [src/pages/category/[categoryCode].tsx](src/pages/category/[categoryCode].tsx)
- [components/page-templates/ProductListingTemplate/ProductListingTemplate.tsx](components/page-templates/ProductListingTemplate/ProductListingTemplate.tsx)
- [hooks/queries/search/useGetSearchedProducts/useGetSearchedProducts.ts](hooks/queries/search/useGetSearchedProducts/useGetSearchedProducts.ts)
- [lib/gql/queries/product-search.ts](lib/gql/queries/product-search.ts)
- [lib/helpers/buildProductSearchParams.ts](lib/helpers/buildProductSearchParams.ts)
- [components/layout/MegaMenu/MegaMenu.tsx](components/layout/MegaMenu/MegaMenu.tsx)
- [components/product/ProductCard.tsx](components/product/ProductCard.tsx)

---

If you'd like, I can:
- scaffold a new page that lists all products (create `pages/all-products.tsx`) using the same hook, or
- add a small script that fetches all pages server-side and writes a combined result for testing.

Let me know which you prefer.
