import React from 'react'
import ServiceImage1 from '../../../public/Icons/graduation.png'
import ServiceImage2 from '../../../public/Icons/abroad-study.png'
import ServiceImage3 from '../../../public/Icons/approve.png'
import ServiceImage4 from '../../../public/Icons/school.png'
import ServiceImage5 from '../../../public/Icons/test.png'
import ServiceImage6 from '../../../public/Icons/money.png'
import ServiceImage7 from '../../../public/Icons/home.png'

const ChooseUs = () => {
    const serviceList = [
        {id : 1, img : ServiceImage1, title : "Expert Guidance for All Programs", desc : "Comprehensive support for undergraduate, graduate, and professional programs tailored to your academic goals."},
        {id : 2, img : ServiceImage2, title : "Global University Network", desc : "Access to top universities in the USA, UK, Australia, Canada, Japan, and Europe with partnership benefits."},
        {id : 3, img : ServiceImage3, title : "Visa & Documentation Expertise", desc : "Complete visa counselling and documentation assistance with high success rates across all destinations."},
        {id : 4, img : ServiceImage4, title : "Personalized University Selection", desc : "Customized university matching based on your academic profile, career goals, and budget requirements."},
        {id : 5, img : ServiceImage5, title : "Comprehensive Test Preparation", desc : "Expert coaching for IELTS, TOEFL, PTE, SAT, GRE, and GMAT with proven success strategies."},
        {id : 6, img : ServiceImage6, title : "Scholarship & Financial Support", desc : "Guidance on scholarship opportunities and financial planning to make your education affordable."},
        {id : 7, img : ServiceImage7, title : "Post-Arrival Assistance", desc : "Comprehensive support including accommodation help, airport pickup, orientation, and settling-in assistance in your chosen country."}
    ];

  return (
    <>
        <section id="choose-us" className='px-6 md:px-12 border-b border-[#0F172A]'>
            <div className='md:max-w-7xl mx-auto py-6 md:py-12 flex flex-col items-center justify-center'>
                <h2 className='text-[#0F172A] text-3xl md:text-6xl md:leading-16 tracking-wider uppercase'>Why Choose Us</h2>
                <p className='mt-3 text-center text-xl md:text-2xl tracking-wide'>Why choose <strong className='text-[#F59E0B]'>OASIS</strong> as your study <strong className='text-[#F59E0B]'>Abroad Consultancy</strong> ? </p>
                <div className='mt-2 md:mt-8 md:grid grid-cols-2 gap-8'>
                    {serviceList.map(item => (
                    <div key={item.id} className='md:border-l-8 border-t-8 md:border-t-0 border-[#0F172A] rounded-xl shadow-sm md:h-36 w-full p-4 mt-4 transition-transform duration-300 ease-in-out hover:scale-105'>
                        <div className='flex flex-col md:flex-row gap-6 items-center justify-center'>
                            <div className='flex items-center justify-center rounded-full bg-[#1E40AF] h-24 w-24 md:h-16 md:w-32'><img src={item.img} alt="Why Choose us" className='h-12 w-12 md:h-8 md:w-8 object-contain invert' /></div>
                            <div>
                                <h3 className='text-[#F59E0B] text-xl md:tracking-wider mb-3'>{item.title}</h3>
                                <p>{item.desc}</p>
                            </div>
                        </div>
                    </div>
                    ))}
                </div>

            </div>
        </section>
    </>
  )
}

export default ChooseUs
