import { productCardFragment } from "../fragments/custom";

export const productSearchQuery = /* GraphQL */ `
    query ProductSearch($query: String, $pageSize: Int) {
        productSearch(query: $query, pageSize: $pageSize) {
            totalCount
            items {
              ...ProductCard
            }
        }
    }
    ${productCardFragment}
`