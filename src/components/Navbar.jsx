import React from 'react'
import Logo from '../images/logo.svg'
import { FaArrowUp, FaEllipsisV, FaShoppingCart, FaStore } from 'react-icons/fa'
import { MdPerson } from 'react-icons/md'
import { AiOutlineSearch } from 'react-icons/ai'
import { Link } from 'react-router-dom'

// const Navbar = () => {
//   return (
//     <div className="fixed top-0 left-0 w-full lg:bg-white md:bg-amber-600 sm:bg-red-700 shadow-md z-50">
//       <div className="max-w-screen-xl mx-auto flex items-center justify-between px-6 py-3 gap-6">

//         {/* Logo */}
//         <img className="h-10 mr-50" src={Logo} alt="Flipkart Logo" />

//         {/* Search Bar */}
//         <div className="flex flex-grow max-w-xl h-10 bg-sky-50 items-center px-3 rounded-[6px]">
//           <AiOutlineSearch size={22} className="text-gray-600" />
//           <input
//             type="text"
//             placeholder="Search for Products, Brands and More"
//             className="flex-grow bg-transparent border-none outline-none px-3 text-sm placeholder-gray-500"
//           />
//         </div>

//         {/* Navigation Icons */}
//         <div className="flex items-center gap-6 text-sm font-medium text-gray-700">
//           <div className="flex items-center gap-1 cursor-pointer hover:text-blue-600">
//             <MdPerson size={20} />
//             <span><Link to="/login" >Login</Link></span>
//           </div>
//           <div className="flex items-center gap-1 cursor-pointer hover:text-blue-600">
//             <FaShoppingCart size={20} />
//             <span><Link to="/cart">Cart</Link></span>
//           </div>
//           <div className="flex items-center gap-1 cursor-pointer hover:text-blue-600">
//             <FaStore size={20} />
//             <span>Become a Seller</span>
//           </div>
          
//           <div className="ml-4 cursor-pointer text-gray-500 hover:text-gray-700">
//             <FaEllipsisV size={18} />
            
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }


const Navbar = () => {
  return (
    <div className="fixed top-0 left-0 w-full lg:bg-white md:bg-amber-600 sm:bg-red-700 shadow-md z-50">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between px-6 py-3 gap-6">

        {/* Logo */}
        <img className="h-10 mr-50" src={Logo} alt="Flipkart Logo" />

        {/* Search Bar */}
        <div className="flex flex-grow max-w-xl h-10 bg-sky-50 items-center px-3 rounded-[6px]">
          <AiOutlineSearch size={22} className="text-gray-600" />
          <input
            type="text"
            placeholder="Search for Products, Brands and More"
            className="flex-grow bg-transparent border-none outline-none px-3 text-sm placeholder-gray-500"
          />
        </div>

        {/* Navigation Icons */}
        <div className="flex items-center gap-6 text-sm font-medium text-gray-700">
          <div className="flex items-center gap-1 cursor-pointer hover:text-blue-600">
            <MdPerson size={20} />
            <span><Link to="/login">Login</Link></span>
          </div>
          <div className="flex items-center gap-1 cursor-pointer hover:text-blue-600">
            <FaShoppingCart size={20} />
            <span><Link to="/cart">Cart</Link></span>
          </div>
          <div className="flex items-center gap-1 cursor-pointer hover:text-blue-600">
            <FaStore size={20} />
            <span>Become a Seller</span>
          </div>

          {/* Modified part with tooltip */}
          <div className="relative ml-4 group inline-block cursor-pointer text-gray-500 hover:text-gray-700">
            <FaEllipsisV size={18} />

            <div className="
              absolute 
              right-[0px] 
              top-[95px] 
              transform -translate-y-1/2 
              ml-2 
              whitespace-nowrap 
              bg-white 
              text-black
              text-xs 
              px-6 
              py-3
              rounded 
              opacity-0 
              group-hover:opacity-100 
              transition-opacity 
              duration-400
              pointer-events-none
              
            ">
            <ul className='flex flex-col gap-4'>
             <span className='flex items-center gap-2'><i class="fa-solid fa-bell"></i> <li>Notification Preferences</li></span>
             <span className='flex items-center gap-2'><i class="fa-solid fa-headset"></i> <li>24x7 Customer Care</li></span>
             <span className='flex items-center gap-2'> <FaArrowUp /> <li>Advertise </li></span>
             <span className='flex items-center gap-2'><i class="fa-solid fa-download"></i> <li> Download App</li></span>
            </ul>
               
              
             
             
          
             
             
             
              
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};


export default Navbar