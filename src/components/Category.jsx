import React from 'react'
import Image1 from '../images/cat1.jpeg'
import Image2 from '../images/cat2.jpeg'
import Image3 from '../images/cat3.jpeg'
import Image4 from '../images/cat4.jpeg'
import Image5 from '../images/cat5.jpeg'
import Image6 from '../images/cat6.webp'
import Image7 from '../images/cat7.jpeg'
import Image8 from '../images/cat8.jpeg'
import Image9 from '../images/cat9.jpeg'

const Category = () => {
  const Images = [
    {
      img: Image1,
      title: "minutes"
    },
    {
      img: Image2,
      title: "Mobiles & Tablets"
    },
    {
      img: Image3,
      title: "fashion"
    },
    {
      img: Image4,
      title:"Electronics"
    }, 
    {
      img: Image5,
      title:"Home & Furniture"
    }, 
    {
      img: Image6,
      title:"TVs & Appliances"
    }, 
    {
      img: Image7,
      title:"Flight Bookings"
    }, 
    {
      img: Image8,
      title:"Beauty & Food"
    }, 
    {
      img: Image9,
      title:"Grocery"
    }, 
  ]
  return (
    <div className="top-16 w-[98%] h-35 bg-white flex items-center justify-center px-6 py-4 shadow-md gap-10">
      {
        Images.map((item) => {
          return(
            <div className='flex flex-col items-center'>
              <img className='w-20 h-16 rounded-xl' src={item.img} alt="" />
              <h3>{item.title}</h3>
            </div>
          )
        })
      }
    </div>
  )
}

export default Category