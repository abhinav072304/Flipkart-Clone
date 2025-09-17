import React from 'react'
import SecondFooter from './SecondFooter'

const Footer = () => {
    return (
        <div className='bg-stone-900 w-full h-70 flex'>
            <div className='flex mt-11 pl-3  w-[60%] ml-10'>
                <div className='text-white flex flex-col w-[25%] justify'>
                    <h3 className='ml-4 font-light text-gray-500 text-[15px]'>ABOUT</h3>
                    <p className='text-[12px] font-light ml-4 mt-4'>Contact Us</p>
                    <p className='text-[12px] font-light ml-4'>About Us</p>
                    <p className='text-[12px] font-light ml-4'>Carrers </p>
                    <p className='text-[12px] font-light ml-4'>Flipkart Stories </p>
                    <p className='text-[12px] font-light ml-4'>Press </p>
                    <p className='text-[12px] font-light ml-4'>Corporate Information</p>
                </div>
                <div className='text-white flex flex-col w-[25%] justify'>
                    <h3 className='ml-4 font-light text-gray-500 text-[15px]'>GROUP COMPANIES</h3>
                    <p className='text-[12px] font-light ml-4 mt-4'>Myntra</p>
                    <p className='text-[12px] font-light ml-4'>Cleartrip</p>
                    <p className='text-[12px] font-light ml-4'>Shopsy</p>
                </div>
                <div className='text-white flex flex-col w-[25%] justify'>
                    <h3 className='ml-4 font-light text-gray-500 text-[15px]'>HELP</h3>
                    <p className='text-[12px] font-light ml-4 mt-4'>Payments</p>
                    <p className='text-[12px] font-light ml-4'>Shipping</p>
                    <p className='text-[12px] font-light ml-4'>Cancellation & Returns </p>
                    <p className='text-[12px] font-light ml-4'>FAQ</p>
                </div>
                <div className='text-white flex flex-col w-[25%] justify'>
                    <h3 className='ml-4 font-light text-gray-500 text-[15px]'>CONSUMER POLICY</h3>
                    <p className='text-[12px] font-light ml-4 mt-4'>Cancellation & Returns</p>
                    <p className='text-[12px] font-light ml-4'>Terms Of Use</p>
                    <p className='text-[12px] font-light ml-4'>Security</p>
                    <p className='text-[12px] font-light ml-4'>Privacy </p>
                    <p className='text-[12px] font-light ml-4'>Sitemap</p>
                    <p className='text-[12px] font-light ml-4'>EPR Compliance</p>
                </div>
                <span className='w-[1px] h-55 bg-gray-500'></span>

            </div>
            <div className='text-white flex flex-col w-[20%] justify mt-10'>
                <h3 className='ml-4 font-light text-gray-500 text-[12px]'>Mail Us :</h3>
                <p className='text-[12px] font-extralight ml-4 mt-4'>Flipkart Internet Private Limited, </p>
                <p className='text-[12px] font-extralight ml-4'>Building Alyssa, Begonia &</p>
                <p className='text-[12px] font-extralight ml-4'>Clove Embassy Tech Village,</p>
                <p className='text-[12px] font-extralight ml-4'>Outer Ring Road, Devarabeesanahalli Village, </p>
                <p className='text-[12px] font-extralight ml-4'>Bengaluru, 560103,</p>
                <p className='text-[12px] font-extralight ml-4'>Karnataka India</p>
            </div>

            <div className='text-white flex flex-col w-[20%] justify mt-6'>
                <h3 className='m-4 font-light text-gray-500 text-[12px]'>Registred Office Address</h3>
                <p className='text-[12px] font-extralight ml-4'>Flipkart Internet Private Limited, </p>
                <p className='text-[12px] font-extralight ml-4'>Building Alyssa, Begonia &</p>
                <p className='text-[12px] font-extralight ml-4'>Clove Embassy Tech Village,</p>
                <p className='text-[12px] font-extralight ml-4'>Outer Ring Road, Devarabeesanahalli Village, </p>
                <p className='text-[12px] font-extralight ml-4'>Bengaluru, 560103,</p>
                <p className='text-[12px] font-extralight ml-4'>Karnataka India</p>
                <p className='text-[12px] font-extralight ml-4'>CIN : U51109KA2012PTC066107</p>
                <p className='text-[12px] font-extralight ml-4'>Telephone:044-45614700 / 044-7641600 </p>
            </div>
        </div>
    )
}

export default Footer