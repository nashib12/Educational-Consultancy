import React from 'react'
import Hero from '../Components/Home/Hero'
import Introduction from '../Components/Home/Introduction'
import ServiceSection from '../Components/Home/ServiceSection'
import TopDestination from '../Components/Home/TopDestination'
import ChooseUs from '../Components/Home/ChooseUs'
import Partner from '../Components/Home/Partner'
import Testimonial from '../Components/Home/Testimonial'
import FaqsSection from '../Components/Home/FaqsSection'
import GetInTouch from '../Components/Home/GetInTouch'

const Home = () => {
  return (
    <div>
    <Hero />
    <Introduction />
    <ServiceSection />
    <TopDestination />
    <ChooseUs />
    <Partner />
    <Testimonial />
    <FaqsSection />
    <GetInTouch />
    </div>
  )
}

export default Home
