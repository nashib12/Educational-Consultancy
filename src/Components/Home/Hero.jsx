import React from 'react'
import HeroImage from '../../../public/Images/Home/hero-bg.jpg'
import GraduationImg from '../../../public/Icons/graduation.png'
import PeopleImg from '../../../public/Icons/people.png'
import TropyImg from '../../../public/Icons/trophy.png'

const Hero = () => {
  return (
    <>
        <section id="hero">
            <div className='relative'>
                <img src={HeroImage} alt="Hero Poster" className='h-screen w-full md:w-screen object-cover' />
                <div className='absolute inset-0 bg-[#0F172A]/60' />
                <div className='absolute bottom-6 md:bottom-20 px-6 md:px-12 md:max-w-3xl text-white'>
                    <h1 className='text-3xl md:text-5xl tracking-wider md:leading-14 mb-3'>Years Of Educational Excellence: Trust Oasis for Global Opportunities</h1>
                    <p className='md:text-lg text-justify'>Since 2005, Oasis Abroad Study Services has empowered students with expert guidance for international education, join us to achieve your academic and career aspirations.</p>
                    <button className='uppercase bg-[#1E40AF] text-lg w-48 h-14 mt-3 cursor-pointer transition-all ease-in hover:scale-95 hover:translate-x-1'>Get In Touch</button>
                </div>
            </div>
            <div className='bg-[#0F172A] w-full md:w-screen px-6 md:px-12 py-6 md:py-10  md:grid grid-cols-4 gap-4 text-white'>
                <h2 className='text-lg md:text-2xl tracking-wide md:leading-10'>Your Trusted Partner in Global Education</h2>
                <div className='flex gap-4 items-center justify-center mt-3 md:mt-0'>
                    <img src={GraduationImg} alt='Graduation Hat' className='h-8 w-8 md:h-12 md:w-12 object-contain invert' />
                    <div className='flex flex-col gap-1 '>
                        <h2 className='md:text-lg'>High Visa Rate</h2>
                        <p className='text-sm'>Oasis take pride in our high visa success rate.</p>
                    </div>
                </div>
                <div className='flex gap-4 items-center justify-center mt-3 md:mt-0'>
                    <img src={PeopleImg} alt='Group of people' className='h-8 w-8 md:h-12 md:w-12 object-contain invert' />
                    <div className='flex flex-col gap-1'>
                        <h2 className='md:text-lg'>Professional Team</h2>
                        <p className='text-sm'>Our team offers personalized, guidance for students' goals.</p>
                    </div>
                </div>
                <div className='flex gap-4 items-center justify-center mt-3 md:mt-0'>
                    <img src={TropyImg} alt='Trophy' className='h-8 w-8 md:h-12 md:w-12 object-contain invert' />
                    <div className='flex flex-col gap-1'>
                        <h2 className='md:text-lg'>Student Guidance</h2>
                        <p className='text-sm'>Personalized and Ethical Guidance for Students.</p>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}

export default Hero
