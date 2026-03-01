import React from 'react'
import IntroImage from '../../../public/Images/Home/Untitled-design-19.png'

const Introduction = () => {
  return (
    <>
        <section id='introducation' className='bg-[#F8FAFC] border-b border-[#0F172A]'>
            <div className='md:max-w-7xl mx-auto md:grid grid-cols-2 gap-12 px-6 py-6 md:px-12 md:py-12'>
                <img src={IntroImage} alt="Managing Directors" className='h-120 md:h-160 w-auto object-cover' />
                <div className='flex flex-col mt-12 items-center md:items-start'>
                    <span className='tracking-wide text-[#0F172A] md:text-lg'>Welcome to</span>
                    <h2 className='text-[#0F172A] tracking-wider md:leading-16 text-3xl md:text-5xl uppercase'>Oasis Abroad Study</h2>
                    <h3 className='text-[#0F172A] tracking-wide md:text-xl mt-2'>Empowering Students Since 2005: Oasis Abroad Study Services</h3>
                    <p className='mt-3 text-justify'>Introducing Oasis Abroad Study Services & Consultancy:Established in 2005 as Oasis Institute and later transitioning to Oasis Abroad Study Services & Consultancy, we have been a trusted name in the education sector in Nepal. Approved by the Ministry of Industry, Commerce & Supplies, Government of Nepal, our company is dedicated to providing quality services in the field of international education.</p>
                    <p className='mt-3 text-justify'>With a focus on career counseling, unbiased visa information, and test preparation classes, Oasis is committed to guiding deserving candidates towards their educational aspirations. Our journey began in Hetauda, the industrial hub of Nepal, before expanding to Kathmandu, the capital city, to broaden our reach and opportunities globally</p>
                    <button className='bg-[#1E40AF] text-white text-center px-4 py-2 mt-6 h-14 w-46 cursor-pointer text-xl transition-all duration-300 ease-in hover:scale-95 hover:translate-x-1'>Read More</button>
                </div>
            </div>
        </section>
    </>
  )
}

export default Introduction
