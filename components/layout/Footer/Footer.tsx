// // import React from 'react'
// // import { Box, Grid, Typography, Link, Stack, TextField, Button, Divider } from '@mui/material'
// // import { KiboImage } from '@/components/common'

// // const FooterLink = ({ text, link }: any) => (
// //   <Typography variant="body2" sx={{ mb: 1.2 }}>
// //     <Link
// //       href={link}
// //       underline="hover"
// //       sx={{
// //         color: 'grey.700',
// //         '&:hover': { color: 'primary.main' },
// //       }}
// //     >
// //       {text}
// //     </Link>
// //   </Typography>
// // )

// // export default function Footer() {
// //   return (
// //     <Box
// //       component="footer"
// //       sx={{
// //         backgroundColor: '#f4f6f8',
// //         pt: 6,
// //         pb: 4,
// //         mt: 10,
// //       }}
// //     >

// //       <Box
// //         sx={{
// //           textAlign: 'center',
// //           mb: 5,
// //         }}
// //       >
// //         <Typography 
// //           variant="h5" fontWeight={600} mb={2}
// //         >
// //           Join Our Community
// //         </Typography>

// //         <Stack
// //           direction={{ xs: 'column', sm: 'row' }}
// //           spacing={2}
// //           justifyContent="center"
// //         >
// //           <TextField
// //             size="small"
// //             placeholder="Enter your email"
// //             sx={{ backgroundColor: 'white', minWidth: 280 }}
// //           />
// //           <Button variant="contained" sx={{ px: 4 }}>
// //             Subscribe
// //           </Button>
// //         </Stack>
// //       </Box>

// //       <Divider sx={{ mb: 5 }} />


// //       <Grid container spacing={6} px={{ xs: 3, md: 10 }}>
        
// //         <Grid item xs={6} md={3}>
// //           <Typography variant="subtitle2" fontWeight={600} mb={2}>
// //             About
// //           </Typography>
// //           <FooterLink text="Our Story" link="#" />
// //           <FooterLink text="Careers" link="#" />
// //           <FooterLink text="Media" link="#" />
// //           <FooterLink text="Wholesale" link="#" />
// //         </Grid>

// //         <Grid item xs={6} md={3}>
// //           <Typography variant="subtitle2" fontWeight={600} mb={2}>
// //             Support
// //           </Typography>
// //           <FooterLink text="Help Center" link="#" />
// //           <FooterLink text="Shipping Info" link="#" />
// //           <FooterLink text="Returns" link="#" />
// //           <FooterLink text="Track Order" link="#" />
// //         </Grid>

// //         <Grid item xs={6} md={3}>
// //           <Typography variant="subtitle2" fontWeight={600} mb={2}>
// //             Programs
// //           </Typography>
// //           <FooterLink text="Affiliate Program" link="#" />
// //           <FooterLink text="Student Discount" link="#" />
// //           <FooterLink text="Corporate Orders" link="#" />
// //         </Grid>

// //         <Grid item xs={6} md={3}>
// //           <Typography variant="subtitle2" fontWeight={600} mb={2}>
// //             Connect
// //           </Typography>

// //           <Stack direction="row" spacing={2} mt={1}>
// //             <KiboImage src="/icons/facebook.svg" alt="facebook" width={24} height={24} />
// //             <KiboImage src="/icons/twitter.svg" alt="twitter" width={24} height={24} />
// //             <KiboImage src="/icons/google.svg" alt="google" width={24} height={24} />
// //             <KiboImage src="/icons/youtube.svg" alt="youtube" width={24} height={24} />
// //           </Stack>
// //         </Grid>
// //       </Grid>

      
// //       <Box
// //         sx={{
// //           mt: 6,
// //           pt: 3,
// //           borderTop: '1px solid #e0e0e0',
// //           textAlign: 'center',
// //         }}
// //       >
// //         <Typography variant="body2" color="text.secondary">
// //           © {new Date().getFullYear()} UrbanFit. All rights reserved.
// //         </Typography>
// //       </Box>
// //     </Box>
// //   )
// // }



// import React from "react"
// import { KiboImage } from "@/components/common"

// type FooterLinkProps = {
//   text: string
//   link: string
// }

// const FooterLink = ({ text, link }: FooterLinkProps) => (
//   <p className="mb-1.5 text-sm">
//     <a
//       href={link}
//       className="text-gray-700 hover:text-blue-600 transition"
//     >
//       {text}
//     </a>
//   </p>
// )

// export default function Footer() {
//   return (
//     <footer className="bg-gray-100 pt-16 pb-10 mt-24">

//       {/* <div className="text-center mb-12 px-4">
//         <h2 className="text-2xl font-semibold mb-4">
//           Join Our Community
//         </h2>

//         <div className="flex flex-col sm:flex-row justify-center gap-4">
//           <input
//             type="email"
//             placeholder="Enter your email"
//             className="bg-white min-w-[280px] px-4 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//           <button className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
//             Subscribe
//           </button>
//         </div>
//       </div> */}

//       {/* <div className="border-t border-gray-300 mb-12"></div> */}

//       <div className="grid grid-cols-2 md:grid-cols-4 gap-10 px-6 md:px-20">

//         <div>
//           <h3 className="text-sm font-semibold mb-4">About</h3>
//           <FooterLink text="Our Story" link="#" />
//           <FooterLink text="Careers" link="#" />
//           <FooterLink text="Media" link="#" />
//           <FooterLink text="Wholesale" link="#" />
//         </div>

//         <div>
//           <h3 className="text-sm font-semibold mb-4">Support</h3>
//           <FooterLink text="Help Center" link="#" />
//           <FooterLink text="Shipping Info" link="#" />
//           <FooterLink text="Returns" link="#" />
//           <FooterLink text="Track Order" link="#" />
//         </div>

//         <div>
//           <h3 className="text-sm font-semibold mb-4">Programs</h3>
//           <FooterLink text="Affiliate Program" link="#" />
//           <FooterLink text="Student Discount" link="#" />
//           <FooterLink text="Corporate Orders" link="#" />
//         </div>

//         <div>
//           <h3 className="text-sm font-semibold mb-4">Connect</h3>

//           <div className="flex gap-4 mt-2">
//             <KiboImage src="/icons/facebook.svg" alt="facebook" width={24} height={24} />
//             <KiboImage src="/icons/twitter.svg" alt="twitter" width={24} height={24} />
//             <KiboImage src="/icons/google.svg" alt="google" width={24} height={24} />
//             <KiboImage src="/icons/youtube.svg" alt="youtube" width={24} height={24} />
//           </div>
//         </div>

//       </div>

//       <div className="mt-16 pt-6 border-t border-gray-300 text-center">
//         <p className="text-sm text-gray-500">
//           © {new Date().getFullYear()} UrbanFit. All rights reserved.
//         </p>
//       </div>

//     </footer>
//   )
// }

// import React from "react"
// import { KiboImage } from "@/components/common"

// type FooterLinkProps = {
//   text: string
//   link: string
// }

// const FooterLink = ({ text, link }: FooterLinkProps) => (
//   <p className="mb-2 text-sm">
//     <a
//       href={link}
//       className="text-gray-600 hover:text-black transition-colors duration-200"
//     >
//       {text}
//     </a>
//   </p>
// )

// export default function Footer() {
//   return (
//     <footer className="bg-white border-t border-gray-200 mt-24">

//       {/* Main Footer */}
//       <div className="max-w-7xl mx-auto px-6 md:px-10 py-14">

//         <div className="grid grid-cols-2 md:grid-cols-4 gap-10">

//           {/* About */}
//           <div>
//             <h3 className="text-sm font-semibold text-black mb-4 tracking-wide">
//               About
//             </h3>
//             <FooterLink text="Our Story" link="#" />
//             <FooterLink text="Careers" link="#" />
//             <FooterLink text="Media" link="#" />
//             <FooterLink text="Wholesale" link="#" />
//           </div>

//           {/* Support */}
//           <div>
//             <h3 className="text-sm font-semibold text-black mb-4 tracking-wide">
//               Support
//             </h3>
//             <FooterLink text="Help Center" link="#" />
//             <FooterLink text="Shipping Info" link="#" />
//             <FooterLink text="Returns" link="#" />
//             <FooterLink text="Track Order" link="#" />
//           </div>

//           {/* Programs */}
//           <div>
//             <h3 className="text-sm font-semibold text-black mb-4 tracking-wide">
//               Programs
//             </h3>
//             <FooterLink text="Affiliate Program" link="#" />
//             <FooterLink text="Student Discount" link="#" />
//             <FooterLink text="Corporate Orders" link="#" />
//           </div>

//           {/* Social */}
//           <div>
//             <h3 className="text-sm font-semibold text-black mb-4 tracking-wide">
//               Connect
//             </h3>

//             <div className="flex gap-4 mt-2">
//               <div className="p-2 rounded-full hover:bg-gray-100 transition">
//                 <KiboImage src="/icons/facebook.svg" alt="facebook" width={20} height={20} />
//               </div>

//               <div className="p-2 rounded-full hover:bg-gray-100 transition">
//                 <KiboImage src="/icons/twitter.svg" alt="twitter" width={20} height={20} />
//               </div>

//               <div className="p-2 rounded-full hover:bg-gray-100 transition">
//                 <KiboImage src="/icons/google.svg" alt="google" width={20} height={20} />
//               </div>

//               <div className="p-2 rounded-full hover:bg-gray-100 transition">
//                 <KiboImage src="/icons/youtube.svg" alt="youtube" width={20} height={20} />
//               </div>
//             </div>
//           </div>

//         </div>

//       </div>

//       {/* Bottom Bar */}
//       <div className="border-t border-gray-200">
//         <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 text-center">
//           <p className="text-sm text-gray-500">
//             © {new Date().getFullYear()} UrbanFit. All rights reserved.
//           </p>
//         </div>
//       </div>

//     </footer>
//   )
// }

import React from "react"
import { KiboImage } from '@/components/common'

type FooterLinkProps = {
  text: string
  link: string
}

const FooterLink = ({ text, link }: FooterLinkProps) => (
  <p className="mb-2 text-sm">
    <a
      href={link}
      className="block text-gray-400 text-sm mb-2 hover:text-white transition"
    >
      {text}
    </a>
  </p>
)

export default function Footer() {
  return (
    <footer className="bg-[#020617] text-gray-300 mt-24">

      {/* Top Section */}
      <div className="max-w-[1400px] mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-5 gap-10">
      
        {/* Logo */}
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-white mb-3">
            UrbanFit
          </h2>
          <p className="text-sm text-gray-400 max-w-[220px] leading-relaxed">
            Premium fashion and lifestyle products designed for comfort and style.
          </p>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-white font-semibold mb-4">
            Company
          </h3>

          <FooterLink text="About Us" link="#" />
          <FooterLink text="Careers" link="#" />
          <FooterLink text="Press" link="#" />
          <FooterLink text="Blog" link="#" />
        </div>

        {/* Support */}
        <div>
          <h3 className="text-white font-semibold mb-4">
            Support
          </h3>

          <FooterLink text="Help Center" link="#" />
          <FooterLink text="Shipping" link="#" />
          <FooterLink text="Returns" link="#" />
          <FooterLink text="Track Order" link="#" />
        </div>

        {/* Shop */}
        <div>
          <h3 className="text-white font-semibold mb-4">
            Shop
          </h3>

          <FooterLink text="Men" link="#" />
          <FooterLink text="Women" link="#" />
          <FooterLink text="Accessories" link="#" />
          <FooterLink text="Sale" link="#" />
        </div>

        {/* Social Icons */}
        <div>
          <h3 className="text-white font-semibold mb-4">
            Follow Us
          </h3>

          <div className="flex gap-4">

            <a className="bg-gray-800 hover:bg-[#334155] p-2 rounded-full transition">
              <KiboImage src="/icons/facebook.svg" alt="facebook" width={20} height={20} />
            </a>

            <a className="bg-gray-800 hover:bg-[#334155] p-2 rounded-full transition">
              <KiboImage src="/icons/twitter.svg" alt="twitter" width={20} height={20} />
            </a>

            <a className="bg-gray-800 hover:bg-[#334155] p-2 rounded-full transition">
              <KiboImage src="/icons/google.svg" alt="google" width={20} height={20} />
            </a>

            <a className="bg-gray-800 hover:bg-[#334155] p-2 rounded-full transition">
              <KiboImage src="/icons/youtube.svg" alt="youtube" width={20} height={20} />
            </a>

          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-800 text-center py-6">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} UrbanFit. All rights reserved.
        </p>
      </div>
    </footer>
  )
}