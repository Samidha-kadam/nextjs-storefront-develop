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

import React, { useState } from "react"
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

  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [search, setSearch] = useState("")

  return (
    <header className="bg-[#0F172A] text-white border-b border-gray-800">

      <div className="w-full px-4 md:px-10 py-4 flex items-center justify-between gap-6">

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
        <div className="hidden md:flex relative flex-1 max-w-md">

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
            value={search}
            onChange={(e) => {
              const value = e.target.value
              setSearch(value)
          
              router.push(
                {
                  pathname: "/all-products",
                  query: value ? { search: value } : {},
                },
                undefined,
                { shallow: true }
              )
            }}
            className="w-full pl-10 pr-4 py-2 text-sm rounded-md bg-white text-black outline-none"
          />
        
        </div>

        {/* Icons */}
        <div className="flex items-center gap-5">

          {/* Mobile Search Icon */}
          <button
            className="md:hidden hover:opacity-80"
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <KiboImage
              src="/icons/searchWhite.svg"
              alt="search"
              width={22}
              height={22}
            />
          </button>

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
          <button 
            onClick={() => router.push("/cart")}
            className="hover:opacity-80 transition">
            <KiboImage
              src="/icons/cart.svg"
              alt="cart"
              width={22}
              height={22}
            />
          </button>
          {/* <CartIcon size="small" /> */}

          {/* Hamburger */}
          <button 
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

        </div>
      </div>

      {/* Mobile Search Bar */}
      {searchOpen && (
        <div className="md:hidden px-4 pb-4">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full px-4 py-2 rounded-md text-black outline-none"
          />
        </div>
      )}

      {/* Mobile Categories */}
      {menuOpen && (
        <div className="md:hidden bg-[#0F172A] border-t border-gray-800 px-4 py-4 flex flex-col gap-4">
      
          {categoriesTree?.map((category) => (
            <button
              key={category?.categoryCode}
              className="text-sm text-left hover:text-gray-300 transition"
              onClick={() => {
                router.push(`/category/${category?.categoryCode}`)
                setMenuOpen(false)
              }}
            >
              {category?.content?.name}
            </button>
          ))}
      
        </div>
      )}

    </header>
  )
}