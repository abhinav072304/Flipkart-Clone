import React from 'react'
import image1 from '../images/watch.webp'
import image2 from '../images/image3rd.webp'
import image3 from '../images/bags.webp'
import image4 from '../images/wallet.webp'
import image5 from '../images/shirt.webp'
import image6 from '../images/wardrobes.webp'
import image7 from '../images/kitchen.webp'
import image8 from '../images/swings.webp'
import image9 from '../images/shoe.webp'




const BestValue = () => {
    return (
        <div className='w-[98%] h-170 mt-4 flex-shrink-0 flex flex-row gap-4'>

            <div className='bg-white h-full w-full'>
                <div className='ml-5 mt-6'>
                    <h1 className='h-6 w-[96%] mr-2 text-xl'>Best Value Deals on Fashion</h1>
                </div>
                <div className='flex items-center'>
                    <div className='mt-6 ml-2 mr-2 mb-2 grid grid-cols-2 p-2 gap-3 rounded-[1px]'>
                        <div className=' border h-72 w-56 rounded'><img className='h-50 w-50 mt-2 ml-2.5 transition-transform duration-300 ease-in-out hover:scale-90' src={image1} alt="" />
                            <h3 className='ml-2 mt-4'>Wrist Watches</h3>
                            <h2 className='text-green-600 ml-2'>Min. 90% Off </h2></div>
                        <div className=' border h-72 w-56 rounded'><img className='h-56 w-48 ml-3 transition-transform duration-300 ease-in-out hover:scale-90' src={image3} alt="" />
                            <h3 className='ml-2 '>Laptop Bags</h3>
                            <h2 className='text-green-600 ml-2'>Min. 70% Off </h2></div>
                        <div className=' border h-72 w-56 rounded'><img className='h-50 w-50 mt-2 ml-2.5 transition-transform duration-300 ease-in-out hover:scale-90' src={image4} alt="" />
                            <h3 className='ml-2 mt-3 '>Wallets</h3>
                            <h2 className='text-green-600 ml-2'>Min. 70% Off </h2>
                        </div>
                        <div className=' border h-72 w-56 rounded'><img className='h-50 w-45 mt-2 ml-5 transition-transform duration-300 ease-in-out hover:scale-90' src={image5} alt="" />
                            <h3 className='ml-2 mt-3'>Men's T-Shirts</h3>
                            <h2 className='text-green-600 ml-2'>In Focus Now </h2>
                        </div>
                    </div>
                </div>

            </div>

           
                <div className='bg-white h-full w-full'>
                <div className='ml-5 mt-6'>
                    <h1 className='h-6 w-[96%] mr-2 text-xl'>Make Your Home Stylish</h1>
                </div>
                <div className='flex items-center'>
                    <div className='mt-6 ml-2 mr-2 mb-2 grid grid-cols-2 p-2 gap-3 rounded-[1px]'>
                        <div className=' border h-72 w-56 rounded'><img className='h-50 w-45 mt-2 ml-5 transition-transform duration-300 ease-in-out hover:scale-90' src={image6} alt="" />
                            <h3 className='ml-2 mt-4'>Collapsible Wardrobes</h3>
                            <h2 className='text-green-600 ml-2'>Min. 50% Off </h2></div>
                        <div className=' border h-72 w-56 rounded'><img className='h-50 w-45 ml-5 mt-2 transition-transform duration-300 ease-in-out hover:scale-90' src={image7} alt="" />
                            <h3 className='ml-2 mt-3 '>Kitchen Trolleys</h3>
                            <h2 className='text-green-600 ml-2'>Min. 50% Off </h2></div>
                        <div className=' border h-72 w-56 rounded'><img className='h-50 w-50 mt-2 ml-2.5 transition-transform duration-300 ease-in-out hover:scale-90' src={image8} alt="" />
                            <h3 className='ml-2 mt-3 '>Hammock Swimgs </h3>
                            <h2 className='text-green-600 ml-2'>Min. 50% Off </h2>
                        </div>
                        <div className=' border h-72 w-56 rounded'><img className='h-50 w-45 mt-2 ml-5 transition-transform duration-300 ease-in-out hover:scale-90' src={image9} alt="" />
                            <h3 className='ml-2 mt-3'>Shoe Rack</h3>
                            <h2 className='text-green-600 ml-2'>Min. 50% Off </h2>
                        </div>
                    </div>
                </div>

            
            </div>

            <div className='h-full w-full'>
                <img className='h-170 w-full' src={image2} alt="" />
            </div>

        </div>
    )
}

export default BestValue