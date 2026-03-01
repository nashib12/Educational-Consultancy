import React from 'react'
import ServiceImg1 from '../../../public/Icons/abroad-study.png'
import ServiceImg2 from '../../../public/Icons/test.png'
import ServiceImg3 from '../../../public/Icons/discussion.png'
import ServiceImg4 from '../../../public/Icons/research.png'
import RightArrowImg from '../../../public/Icons/right-arrow.png'

const ServiceSection = () => {
    const serviceList = [
        {id : 1, img : ServiceImg1, title : "Visa Processing", content : "Oasis  provide comprehensive visa processing services to ensure that your application is accurate and submitted on time."},
        {id : 2, img : ServiceImg2, title : "Test Preparation", content : "Oasis we provide comprehensive test preparation services to help you excel in your exams and gain admission to your desired universities."},
        {id : 3, img : ServiceImg3, title : "Counseling", content : "We provide  counseling services designed to address every aspect of your academic journey, ensuring you are well-prepared and confident in your decisions."},
        {id : 4, img : ServiceImg4, title : "Course Selection Advice", content : "Oasis, we provide expert course selection advice to help you make informed decisions that align with your interests, strengths, and career aspirations."},
    ];

  return (
    <>
        <section id="service-section" className='px-6 md:px-12 border-b border-[#0F172A]'>
            <div className='md:max-w-7xl mx-auto flex flex-col items-center justify-center py-6 md:py-12 '>
                <h2 className='text-[#0F172A] text-3xl md:text-6xl tracking-wider md:leading-16 uppercase'>Our Services</h2>
                <p className='mt-3 md:mt-6 text-justify md:text-center text-lg md:text-xl'>At <strong className='text-[#F59E0B] uppercase'>Oasis</strong>, our vision is to deliver excellence in educational services, fostering student's growth and guiding them toward success in both their personal and professional lives. </p>
                <div className='md:grid grid-cols-4 gap-16 md:mt-6'>
                    {serviceList.map(item => (
                    <div key={item.id} className='mt-8 grid grid-rows-[auto_auto_1fr_auto] bg-[#F8FAFC]/80 border-2 border-[#F8FAFC]/80 w-80 px-6 py-6 shadow-md rounded-xl'>
                        <div className='bg-[#F59E0B] rounded-full h-24 w-24 flex items-center justify-center'><img src={item.img} alt={item.title} className='h-16 w-16 object-contain invert' /></div>
                        <h2 className='text-[#0F172A] text-3xl tracking-wide my-3'>{item.title}</h2>
                        <p >{item.content}</p>
                        <button className='mt-6 bg-[#1E40AF] w-46 h-14 flex items-center justify-center text-white text-lg cursor-pointer gap-2 transition-all duration-300 ease-in hover:sclae-95 hover:translate-x-1'>Learn More <img src={RightArrowImg} alt="Read More Button" className='h-4 w-4 object-contain invert' /> </button>
                    </div>
                    ))}
                   
                </div>
            </div>
        </section>
    </>
  )
}

export default ServiceSection
