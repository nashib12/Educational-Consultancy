import React from 'react'
import Hero from '../Components/Home/Hero'
import Introduction from '../Components/Home/Introduction'
import ServiceSection from '../Components/Home/ServiceSection'
import ChooseUs from '../Components/Home/ChooseUs'
import Partner from '../Components/Home/Partner'
import FaqsSection from '../Components/Home/FaqsSection'
import Events from '../Components/Home/Events'
import StudentProcess from '../Components/Home/StudentProcess'
import ComplianceSection from '../Components/Home/ComplianceSection'

const Home = () => {
  return (
    <div>
    <Hero />
    <Introduction />
    <ServiceSection />
    <ChooseUs />
    <Events />
    <Partner />
    <StudentProcess />
    <ComplianceSection />
    <FaqsSection />
    </div>
  )
}

export default Home
