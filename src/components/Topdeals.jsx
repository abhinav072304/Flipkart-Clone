import React from 'react'
import Image1 from '../images/td1.webp'
import Image2 from '../images/td2.webp'
import Image3 from '../images/td3.webp'
import Image4 from '../images/td4.webp'
import Image5 from '../images/td5.webp'
import Image6 from '../images/td6.webp'
import Image7 from '../images/td7.webp'
import Image8 from '../images/td8.webp'
import Flight from '../images/flight.webp'


const Topdeals = () => {
    const TopDealsImages = [
       
        
        {
            img: Image5,
            title: "Monitors",
            price: "From ₹6,599",
        },
        {
            img: Image6,
            title: "Fastrack Smartwatc...",
            price: "From ₹1,399",
        },
        {
            img: Image7,
            title: "Printers",
            price: "From ₹2336",
        },
        {
            img: Image8,
            title: "Monitors",
            price: "From ₹7949",
        },
        {
            img: Image3,
            title: "Projector",
            price: "From ₹6990",
        },

        {
            img: Image2,
            title: "Home Essentials",
            price: "Shop Now!",
        },
        {
            img: Image4,
            title: "Best Selling Mobiles",
            price: "From ₹499*",
        },
         {
            img: Image1,
            title: "Fans & Geysers",
            price: "From ₹999 ",
        },
        
        
        

    ]
    return (
        <div className='w-[98%] h-90 mt-2 flex gap-3'>
            <div className="bg-white w-[83%]  shadow-md mt-3">
                <div className="text-xl ml-4 mt-2 pt-2">Top Deals</div>

                <div className="mt-5 overflow-x-auto no-scrollbar">
                    <div className="flex gap-6 px-4 py-3">
                        {TopDealsImages.map((item, index) => (
                            <div
                                key={index}
                                className="w-50 h-60 flex-shrink-0 flex flex-col items-center bg-white p-2 "
                            >
                                <img
                                    className="h-32 w-20 object-center rounded-md transition-transform duration-300 ease-in-out hover:scale-110"
                                    src={item.img}
                                    alt={item.title}
                                />
                                <h4 className="mt-2 text-xl font-medium text-center">
                                    {item.title}
                                </h4>
                                <h2 className=" text-xl font-[15px] text-green-600">
                                    {item.price}
                                </h2>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className='w-full h-90 bg-amber-300'>
                        <img src={Flight} alt="" />
            </div>
        </div>

    )
}

export default Topdeals