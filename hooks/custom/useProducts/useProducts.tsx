import { useQuery } from '@tanstack/react-query'

import { makeGraphQLClient } from '@/lib/gql/client'
import { searchProductsQuery } from '@/lib/gql/queries'
import { buildProductSearchParams } from '@/lib/helpers/buildProductSearchParams'
import { productSearchResultKeys } from '@/lib/react-query/queryKeys'
import type { CategorySearchParams } from '@/lib/types'
import type { ProductSearchResult } from '@/lib/gql/types'
import { productSearchQuery } from '@/lib/gql/queries/custom-productSearch'

// Inputs the hook accepts
interface UseProductsParams {
  categoryCode?: string
  pageSize?: number
}

interface UseProductsResult {
  data?: ProductSearchResult
  isLoading: boolean
  isError: boolean
}

// const fetchProducts = async (params: UseProductsParams) => {
//   const searchParams: CategorySearchParams = {
//     // categoryCode: params.categoryCode,
//     ...(params.categoryCode && { categoryCode: params.categoryCode }),
//     pageSize: params.pageSize ?? 20,
//   } as CategorySearchParams

//   const client = makeGraphQLClient()
//   const variables = buildProductSearchParams(searchParams)

//   const response = await client.request({
//     // document: searchProductsQuery,
//     document: productSearchQuery,
//     variables,
//   })

// //   try {
// //   const response = await client.request({
// //     document: productSearchQuery,
// //     variables,
// //   })

// //   console.log("GraphQL SUCCESS:", response)
// //   return response?.productSearch || response?.products
// // } catch (error) {
// //   console.error("GraphQL ERROR:", error)
// //   throw error
// // }

//   return response?.products ?? response?.productSearch ?? null
// }

const fetchProducts = async (params: UseProductsParams) => {
  try {
    const searchParams: CategorySearchParams = {
      ...(params.categoryCode && { categoryCode: params.categoryCode }),
      pageSize: params.pageSize ?? 20,
    } as CategorySearchParams

    const client = makeGraphQLClient()
    const variables = buildProductSearchParams(searchParams)

    console.log("Variables:", variables)

    const response = await client.request({
      document: productSearchQuery,
      variables,
    })

    console.log("Raw GraphQL Response:", response)

    return response?.products ?? response?.productSearch ?? null
  } catch (error) {
    console.error("ACTUAL GRAPHQL ERROR:", error)
    throw error   // important
  }
}

export const useProducts = (
  params: UseProductsParams
): UseProductsResult => {
//   const { categoryCode } = params

  const { data, isLoading, isError } = useQuery({
    queryKey: productSearchResultKeys.searchParams({
      categoryCode: params.categoryCode,
      pageSize: params.pageSize,
    }),// } as CategorySearchParams),
    
    queryFn: () => fetchProducts(params),
    // enabled: true,//!!params.categoryCode, // only run when we actually have a category
  })

  return { data, isLoading, isError }
}