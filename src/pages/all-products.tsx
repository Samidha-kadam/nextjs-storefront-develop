import { NextPage } from 'next'
import { productGetters } from '@/lib/getters'
import type { Product } from '@/lib/gql/types'
import { useProducts } from '@/hooks/custom/useProducts/useProducts'
import { useRef } from 'react'
import { useRouter } from 'next/router'
import { KiboImage } from '@/components/common'

const AllProductsPage: NextPage = () => {

  const { data, isLoading, isError } = useProducts({ pageSize: 20})

  const router = useRouter()
  const search = (router.query.search as string) || ""
  
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return
    const container = scrollRef.current
    const scrollAmount = container.clientWidth
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="w-10 h-10 border-4 border-gray-300 border-t-black rounded-full animate-spin"></div>
      </div>
    )
  }

  if (isError || !data) {
    return (
      <div className="p-8">
        <h2 className="text-xl font-semibold text-red-500">
          Could not load products
        </h2>
      </div>
    )
  }

  const products = (data.items ?? [])
    .filter((product) => {
      const name = productGetters
        .getName(product as Product)
        .toLowerCase()
  
      return name.includes(search.toLowerCase())
    })
    .slice(0, 12)

  if (products.length === 0) {
    return (
      <div className="p-4">
        <h6 className="text-lg font-semibold">
          No products found.
        </h6>
      </div>
    )
  }

  const handleViewProduct = (productCode: string) => {
    router.push(`/product/${productCode}`)
  }

  return (
    <div className="w-full">

      {/* PRODUCT SECTION */}
      <section className="py-10 px-4 w-full">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">
            Featured Products
          </h2>
        </div> 

        <div className="relative w-full">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scroll-smooth pb-4 scrollbar-hide"
          >
            {products.map((product) => {
              const typedProduct = product as Product
  
              const name = productGetters.getName(typedProduct)
              const imageUrl = productGetters.handleProtocolRelativeUrl(
                productGetters.getCoverImage(typedProduct)
              )
              const shortDescription =productGetters.getShortDescription(typedProduct)
              const price = productGetters.getPrice(typedProduct)
  
              return (
                <div
                  key={typedProduct?.productCode}
                  className="
                    flex-none
                    basis-full
                    sm:basis-1/2
                    lg:basis-1/4
                    bg-white
                    rounded-xl
                    overflow-hidden
                    shadow-sm
                    hover:shadow-xl
                    transition-all
                    duration-300
                    border
                    border-gray-100
                    flex
                    flex-col
                    h-[440px]
                    relative
                  "
                >
                  {/* Image */}
                  <div className="h-56 flex items-center justify-center p-6 border-b rounded-t-xl overflow-hidden">
                    {/* border-b overflow-hidden rounded-t-xl bg-gray-50*/}
                    <button
                      type="button"
                      aria-label="Add to wishlist"
                      className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur border border-gray-200 shadow-sm hover:bg-white transition"
                      onClick={(e) => {
                        e.stopPropagation()
                      }}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5 text-gray-700"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20.8 4.6c-1.6-1.7-4.2-1.7-5.8 0L12 7.7 9 4.6c-1.6-1.7-4.2-1.7-5.8 0-1.8 1.9-1.8 4.9 0 6.8L12 21l8.8-9.6c1.8-1.9 1.8-4.9 0-6.8z" />
                      </svg>
                    </button>
                    {imageUrl && (
                      <img
                        src={imageUrl}
                        alt={name}
                        className="max-h-full object-contain"
                      />
                    )}
                  </div>
  
                  {/* Content */}
                  <div className="p-5 flex flex-col flex-grow">
                    <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
                      {name}
                    </h3>
  
                    {shortDescription && (
                      <div
                        className="mt-2 text-sm text-gray-500 leading-snug line-clamp-2 min-h-[40px] overflow-hidden"
                        dangerouslySetInnerHTML={{
                          __html: shortDescription,
                        }}
                      />
                    )}
                    </div>
  
                    <div className="mt-auto pt-4 pb-6">
                      {/* Price */}
                      <div>
                        {price.special && price.special !== price.regular ? (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-400 line-through">
                              ₹{price.regular}
                            </span>
                            <span className="text-lg font-bold text-red-500">
                              ₹{price.special}
                            </span>
                          </div>
                        ) : (
                          <span className="text-lg font-bold text-gray-900">
                            ₹{price.regular}
                          </span>
                        )}
                      </div>
  
                      <button
                        type="button"
                        onClick={() =>
                          handleViewProduct(product?.productCode as string)
                        }
                        className="mt-4 mb-4 w-full bg-black text-white py-2 rounded-lg text-sm font-medium hover:opacity-80 transition"
                      >
                        View Product
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div> 
        </div>
      </section>
    </div>
  )
}

export default AllProductsPage