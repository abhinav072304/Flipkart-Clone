import React from 'react'
import Image1 from '../images/earlybird1.webp'
import Image2 from '../images/earlybird2.webp'
import Image3 from '../images/earlybird3.webp'

const EarlyBirdDeals = () => {
  return (
    <div className=' w-[98%] h-70 bg-white mt-5 flex gap-2'>
        <div className='w-122 h-70 flex ml-1 mr-0.5 gap-2 shrink'>
        <img src={Image1} alt="" />
        <img src={Image2} alt="" />
        <img src={Image3} alt="" />
        </div>
    </div>
  )
}

export default EarlyBirdDeals