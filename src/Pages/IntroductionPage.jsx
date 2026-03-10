import React from 'react'
import BreadCrumb from '../Components/BreadCrumb'
import IntroImg from '../../public/Images/About-us/introduction.jpg'
import WelcomeImg from '../../public/Images/About-us/welcome.jpg'

const IntroductionPage = () => {
  return (
   <>
        <BreadCrumb setTitle={"Introduction"} />
    <section id='about-us' >
        <div className='md:max-w-7xl mx-auto px-6 md:px-12'>

            <img src={IntroImg} alt="Introduction Image" className='hidden md:block h-120 w-full object-cover pt-12 md:pt-24' />

            <div className='py-12 md:py-24 md:grid grid-cols-2 gap-12'>
                <img src={WelcomeImg} alt="Welcome Image" className='h-80 md:h-160 w-full object-cover' />
                <div className='flex flex-col'>
                    <span className='uppercase'>Who we are</span>
                    <h2 className='text-[#0f172a] text-3xl md:text-6xl tracking-wider leading-12 md:leading-18 mb-3 uppercase'>Introduction</h2>
                </div>
            </div>

        </div>
    </section>
   </>
  )
}

export default IntroductionPage
