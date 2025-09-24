import React from 'react'
import Starter from '../components/starter/starter'
import Service from '../components/service/services'
import UpperFooter from '../components/upperfooter/upperFooter'
import BannerBook from '../components/bannerBook/BannerBook'

const HomePage = () => {
  return (
    <div>
      <div> <Starter /> </div>
      <div> <Service /> </div>
      <div> <UpperFooter /> </div>
      <div> <BannerBook /> </div>
    </div>
  )
}

export default HomePage
