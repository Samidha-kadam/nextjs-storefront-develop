// export default function CustomHeader() {
//     return(
//         // Header
//         <header className="bg-black text-white px-10 py-4">
//           <div className="flex items-center justify-between flex-wrap">
        
//             {/* Logoname */}
//             <div className="flex items-center">
//               <img src="logo.png" alt="UrbanFit Logo" className="h-10"/>
//             </div>name
        
//             {/* Search Bar */}
//             <div className="flex items-center flex-1 max-w-xl mx-5">
//               <input 
//                 type="nametext" 
//                 placeholder="Search products..."
//                 className="w-full px-3 py-2 text-black rounded-l-md outline-none"
//               />name
//               <button className="bg-gray-800 px-4 py-2 rounded-r-md hover:bg-gray-700">
//                 <i className="fnamea fa-search"></i>
//               </button>name
//             </div>name
        
//             {/* Navigation + Icons */}
//             <div className="flex items-center gap-4 text-sm">
//               <a href="#" className="hover:text-gray-300">Order Status</a>
//               <a href="#" className="hover:text-gray-300">Wishlist</a>
//               <a href="#"><i className="fa fa-map-marker text-base"></i></a>
//               <a href="#"><i className="fa fa-user-plus text-base"></i></a>
//               <a href="#"><i className="fa fa-user text-base"></i></a>
//               <a href="#"><i className="fa fa-shopping-cart text-base"></i></a>
//             </div>
        
//           </div>
//         </header>
//     )
// }


// import React from "react"
// import { KiboImage } from "@/components/common"

// export default function CustomHeader() {
//   return (
//     <header className="bg-[#020617] border-b border-gray-800 text-gray-200">

//       <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between">

//         {/* Logo */}
//         <div className="flex items-center gap-2">
//           <h1 className="text-xl font-bold text-white">
//             UrbanFit
//           </h1>
//         </div>


//         {/* Search Bar */}
//         <div className="hidden md:flex items-center w-[420px]">

//           <input
//             type="text"
//             placeholder="Search products..."
//             className="w-full bg-gray-900 border border-gray-700 px-4 py-2 text-sm rounded-l-md focus:outline-none focus:border-gray-500"
//           />

//           <button className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-r-md transition">
//             🔍
//           </button>

//         </div>


//         {/* Navigation Icons */}
//         <div className="flex items-center gap-6">

//           <a className="text-sm hover:text-white transition">
//             Order Status
//           </a>

//           <a className="text-sm hover:text-white transition">
//             Wishlist
//           </a>

//           <a className="hover:opacity-80 transition">
//             <KiboImage
//               src="/icons/location.svg"
//               alt="location"
//               width={20}
//               height={20}
//             />
//           </a>

//           <a className="hover:opacity-80 transition">
//             <KiboImage
//               src="/icons/user.svg"
//               alt="user"
//               width={20}
//               height={20}
//             />
//           </a>

//           <a className="hover:opacity-80 transition">
//             <KiboImage
//               src="/icons/cart.svg"
//               alt="cart"
//               width={20}
//               height={20}
//             />
//           </a>

//         </div>

//       </div>

//     </header>
//   )
// }

import React from "react"
import { KiboImage } from "@/components/common"
import logo from '@/public/icons/logo.png'
import type { Maybe, PrCategory } from "@/lib/gql/types"
import { CartIcon } from "@/components/layout"
import { useRouter } from "next/router"

interface CustomHeaderProps {
  categoriesTree?: Maybe<PrCategory>[]
}

export default function CustomHeader({ categoriesTree }: CustomHeaderProps) {
    const router = useRouter()
  return (
    <header className="bg-[#0F172A] text-white border-b border-gray-800">

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between gap-6">

        {/* Logo */}
        <div 
          className="text-xl font-bold cursor-pointer"
          onClick={() => router.push("/")}
        >
          UrbanFit
        </div>

        {/* Categories */}
        <nav className="hidden md:flex items-center gap-6 font-medium text-sm">

          {categoriesTree?.map((category) => (
            <a
              key={category?.categoryCode}
              href={`/category/${category?.categoryCode}`}
              className="hover:text-gray-300 transition whitespace-nowrap"
            >
              {category?.content?.name}
            </a>
          ))}

        </nav>

        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">

          {/* Search Icon */}
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <KiboImage
              src="/icons/search.svg"
              alt="search"
              width={18}
              height={18}
            />
          </div>
        
          <input
            type="text"
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-2 text-sm rounded-md bg-white text-black outline-none"
          />
        
        </div>

        {/* Icons */}
        <div className="flex items-center gap-5">

          {/* Wishlist */}
          <button 
            onClick={() => router.push("/wishlist")}
            className="hover:opacity-80 transition"
          >
            <KiboImage
              src="/icons/wishlist2.svg"
              alt="wishlist"
              width={22}
              height={22}
            />
          </button>

          {/* Cart */}
          {/* <button className="hover:opacity-80 transition">
            <KiboImage
              src="/icons/cart.svg"
              alt="cart"
              width={22}
              height={22}
            />
          </button> */}
          <CartIcon size="small" />

        </div>

      </div>

    </header>
  )
}