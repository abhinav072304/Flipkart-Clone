import React from 'react'
import image from '../images/Banner.webp'

const Banner = () => {
  return (
    <div className='mt-8 w-[98%] h-60'>
      <img className='w-full h-60 ' src={image} alt="" />
    </div>
  )
}

export default Banner