import React from 'react'
import Image0 from '../images/banner1.webp'

const Slider = () => {
  const SliderImages = [
    {
      img: Image0

    },
  ]

  return (
      <div className='w-[98%] h-60'>

        {
          SliderImages.map((item) => {
            return (

              <img className='w-full h-60 mt-4 border-box' src={item.img} alt="image" />


            )
          })
        }
      </div>
  )
}

export default Slider