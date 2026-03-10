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
                <img src={HeroImage} alt="Hero Poster" className='h-screen md:h-190 w-full md:w-screen object-cover' />
                <div className='absolute inset-0 bg-[#0F172A]/60' />
                <div className='absolute top-1/2 -translate-y-1/2 md:top-2/4 md:-translate-y-1/4 px-6 md:px-12 md:max-w-5xl text-white'>
                    <h1 className='text-4xl md:text-[4rem] tracking-wide md:leading-18 mb-3'>Bridging Nepal to Global Academic Excellence</h1>
                    <p className='text-lg md:text-2xl md:leading-10 mb-6'>Structured pathways to leading <strong className='text-[#f59e0b] '>Russian Universities</strong> guided by transparency, integrity, and institutional credibility.</p>
                    <div className='flex flex-col md:flex-row gap-6'>
                    <button className='uppercase bg-[#1E40AF] w-56 h-14 cursor-pointer transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0'>Book Consultation</button>
                    <button className='uppercase bg-[#f59e0b] text-[#0f172a] w-48 h-14 cursor-pointer transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0'>Register Now</button>
                    </div>
                   </div>
            </div>
            <div className='bg-[#0F172A] w-full md:w-screen px-6 md:px-12 py-6 grid grid-cols-2 md:grid-cols-4 gap-2 text-white'>
                <div className='flex gap-2 items-center md:justify-center mt-3 md:mt-0'>
                    <img src={GraduationImg} alt='Graduation Hat' className='h-8 w-8 object-contain invert' />
                        <h2 className='text-xs leading-6 md:text-base'>Direct University Coordination</h2>
                
                </div>
                <div className='flex gap-2 items-center md:justify-center mt-3 md:mt-0'>
                    <img src={GraduationImg} alt='Graduation Hat' className='h-8 w-8 object-contain invert' />
                        <h2 className='text-xs leading-6 md:text-base'>Transparent Admission Processing</h2>
            
                </div>
                <div className='flex gap-2 items-center md:justify-center mt-3 md:mt-0'>
                    <img src={PeopleImg} alt='Group of people' className='h-8 w-8 object-contain invert' />
                        <h2 className='text-xs leading-6 md:text-base'>Structured Visa Guidance</h2>
                   
                </div>
                <div className='flex gap-2 items-center md:justify-center mt-3 md:mt-0'>
                    <img src={TropyImg} alt='Trophy' className='h-8 w-8 object-contain invert' />
                        <h2 className='text-xs leading-6 md:text-base' >Institutional Collaboration Platform</h2>
                   
                </div>
            </div>
        </section>
    </>
  )
}

export default Hero

