import React from 'react'
import Img1 from '../images/ttr1.webp'
import Img2 from '../images/ttr2.webp'
import Img3 from '../images/ttr3.webp'
import Img4 from '../images/ttr4.webp'
import Img5 from '../images/ttr5.webp'
import Img6 from '../images/ttr6.webp'
import Img7 from '../images/ttr7.webp'
import Img8 from '../images/ttr8.webp'


const TyohaarTrends = () => {
  const trendingImages = [
    
    {
      img: Img2,
      title: "Best of Action Toys",
      offer: "Upto 70% Off",
    },
    {
      img: Img3,
      title: "Geared Cycles",
      offer: "Upto 70% Off",
    },
    {
      img: Img4,
      title: "Top Selling Stationery",
      offer: "From ₹49",
    },
    {
      img: Img5,
      title: "Remote Control Toys",
      offer: "Upto 80% Off",
    },
    {
      img: Img6,
      title: "Soft Toys",
      offer: "Upto 70% Off",
    },
    {
      img: Img7,
      title: "PUMA ADIDAS...",
      offer: "Upto 65% Off",
    },
    {
      img: Img8,
      title: "Dry Fruits",
      offer: "Upto 75% Off",
    },
    {
      img: Img7,
      title: "PUMA ADIDAS...",
      offer: "Upto 65% Off",
    },
    {
      img: Img1,
      title: "Coffee Powder",
      offer: "Upto 80% Off",
    },



  ]
  return (
    <div className='w-[98%] h-90 mt-2 flex gap-3'>
      <div className="bg-white w-full  shadow-md mt-3">
        <div className="text-xl ml-4 mt-2 pt-2">Tyohaar Trends</div>

        <div className="mt-5 overflow-x-auto no-scrollbar">
          <div className="flex gap-6 px-4 py-3">
            {trendingImages.map((item, index) => (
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

export default TyohaarTrends  