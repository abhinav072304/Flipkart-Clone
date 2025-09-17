import React from 'react'

import Img1 from '../images/mob1.webp'
import Img2 from '../images/mob2.webp'
import Img3 from '../images/mob3.webp'
import Img4 from '../images/mob4.webp'
import Img5 from '../images/mob5.webp'
import Img6 from '../images/mob6.webp'
import Img7 from '../images/mob7.webp'
import Img8 from '../images/mob8.webp'
import Img9 from '../images/mob9.webp'


const Mobiles = () => {
    const mobileImages = [

        {
            img: Img8,
            title: "Iphone 15 Pro Max",
            offer: "From ₹111,999* ",
        },
        {
            img: Img7,
            title: "Iphone 13",
            offer: "Just ₹48,999* ",
        },
        {
            img: Img1,
            title: "Nothing Phone 3a",
            offer: "₹Just 24,999* ",
        },
        {
            img: Img9,
            title: "Redmi Note 13 Pro",
            offer: "From ₹21,999* ",
        },
        {
            img: Img2,
            title: "Google Pixel 9",
            offer: "From  ₹69,999* ",
        },
        {
            img: Img3,
            title: "Vivo T4 Lite 5G",
            offer: " From ₹9,999",
        },
        {
            img: Img4,
            title: "Oppo K13x 5G",
            offer: " Just ₹10,749* ",
        },
        {
            img: Img5,
            title: "Realme P3x 5G",
            offer: "Just ₹12,499* ",
        },
        {
            img: Img6,
            title: "Iphone 15",
            offer: "From ₹59,999* ",
        },
        {
            img: Img7,
            title: "Iphone 14",
            offer: "From ₹69,999* ",
        },




    ]
    return (
        <div className='w-[98%] h-90 mt-2 flex gap-3'>
            <div className="bg-white w-full  shadow-md mt-3">
                <div className="text-xl ml-4 mt-2 pt-2">Mobiles</div>

                <div className="mt-5 overflow-x-auto no-scrollbar">
                    <div className="flex gap-6 px-4 py-3">
                        {mobileImages.map((item, index) => (
                            <div
                                key={index}
                                className="w-50 h-60 flex-shrink-0 flex flex-col items-center bg-white p-2 "
                            >
                                <img
                                    className="h-36 w-28 object-center rounded-md transition-transform duration-300 ease-in-out hover:scale-110"
                                    src={item.img}
                                    alt={item.title}
                                />
                                <h4 className="mt-2 text-lg font-medium text-center">
                                    {item.title}
                                </h4>
                                <h2 className=" text-[15px] font-bold text-green-600">
                                    {item.offer}
                                </h2>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>

    )
}

export default Mobiles