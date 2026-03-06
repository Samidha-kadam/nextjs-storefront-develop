import { useQuery } from '@tanstack/react-query'
import getConfig from 'next/config'

import { productSearch } from '@/lib/api/operations'
import type { CategorySearchParams } from '@/lib/types'
import type { Product } from '@/lib/gql/types'

export function useFetchAllProducts(
  baseParams: Partial<CategorySearchParams> = {}
) {
  const { publicRuntimeConfig } = getConfig()

  const defaultPageSize = Number(
    publicRuntimeConfig?.productListing?.pageSize?.[0] || 24
  )

  return useQuery<Product[], Error>({
    queryKey: ['allProducts'],

    queryFn: async () => {
      const accumulator: Product[] = []
      let startIndex = 0
      const pageSize = baseParams.pageSize || defaultPageSize

      while (true) {
        const params: CategorySearchParams = {
          ...baseParams,
          startIndex,
          pageSize,
        } as CategorySearchParams

        const resp = await productSearch(params)

        const result = resp?.data?.products
        const rawItems = (result?.items ?? []) as (Product | null)[]

        // ✅ Remove nulls safely
        const items: Product[] = rawItems.filter(
          (item): item is Product => item !== null
        )

        accumulator.push(...items)

        const total = Number(result?.totalCount || 0)

        if (accumulator.length >= total || items.length === 0) {
          break
        }

        startIndex += pageSize
      }

      return accumulator
    },

    refetchOnWindowFocus: false,
  })
}

export default useFetchAllProducts