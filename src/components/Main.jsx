import React from 'react'
import Category from './Category'
import Slider from './Slider'
import Banner from './Banner'
import Topdeals from './Topdeals'
import EarlyBirdDeals from './EarlyBirdDeals'
import TyohaarTrends from './TyohaarTrends'
import BestValue from './BestValue'
import Mobiles from './Mobiles'
import Summary from './Summary'
import Footer from './Footer'
import Login from './Login'
import SecondFooter from './SecondFooter'

const Main = () => {
    return (
        <div className='flex flex-col items-center mt-18'>
            <Category />
            <Slider />
            <Banner />
            <Topdeals />
            <EarlyBirdDeals />
            <TyohaarTrends />
            <BestValue />
            <Mobiles />
            <Summary />
            <Footer />
            <SecondFooter />
        </div>
    )
}

export default Main