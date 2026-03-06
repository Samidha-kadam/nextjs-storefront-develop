import { productCardFragment } from "../fragments/custom";

export const productDetailsQuery = /* GraphQL */ `
  query ProductDetails($productCode: String!) {
    product(productCode: $productCode) {
      ...ProductCard
      content {
        productFullDescription
      }
      options {
        attributeDetail {
          name
        }
        values {
          value
          isSelected
        }
      }
    }
  }
  ${productCardFragment}
`