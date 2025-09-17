import React from 'react'
import img from "../images/footer.svg"
import { FaStore } from 'react-icons/fa'
import { MdCampaign } from 'react-icons/md'

const SecondFooter = () => {
  return (
    <div className='w-full h-[70px] bg-stone-900 border-t border-t-gray-500 text-white items-center flex justify-evenly'>

        <a className='text-[12px] font-medium flex gap-2' href="#" class="hover:text-white"><FaStore size={14} color="yellow" />Become a Seller</a>
        <a className='text-[12px] font-medium flex gap-2' href="#" class="hover:text-white"><MdCampaign size={18} color="yellow" />Advertise</a>
        <a className='text-[12px] font-medium flex gap-2' href="#" class="hover:text-white"><span className='text-amber-300'><i class="fa-solid fa-gift"></i></span>Gift Cards</a>
        <a className='text-[12px] font-medium flex gap-2' href="#" class="hover:text-white"><span className='text-amber-300'><i class="fa-solid fa-handshake-angle"> </i></span>Help Center</a>
        <div class="text-[12px]">&copy; 2007-2025 Flipkart.com</div>
         <img className='mr-20' src={img} alt="" />
        
        
    </div>
    
  )
}

export default SecondFooter