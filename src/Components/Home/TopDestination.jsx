import React from 'react'
import Image1 from '../../../public/Images/Home/Asia.jpg'
import Image2 from '../../../public/Images/Home/Australia.jpg'
import Image3 from '../../../public/Images/Home/Canada.jpg'
import Image4 from '../../../public/Images/Home/Europe.jpg'
import Image5 from '../../../public/Images/Home/New Zealand.jpg'
import Image6 from '../../../public/Images/Home/USA.jpg'
import { Link } from 'react-router-dom'
import ArrowRightImg from '../../../public/Icons/right-arrow.png'

const TopDestination = () => {
    const destinationList = [
        {id : 1, img : Image1, title : "Sudy in Asia", slug : "study-in-asia"},
        {id : 2, img : Image2, title : "Study in Australia", slug : "study-in-austarlia"},
        {id : 3, img : Image3, title : "Study in Canada", slug : "study-in-canada"},
        {id : 4, img : Image4, title : "Study in Europe", slug : "study-in-europw"},
        {id : 5, img : Image5, title : "Study in New Zealand", slug : "study-in-new-zealand"},
        {id : 6, img : Image6, title : "Study in USA", slug : "study-in-usa"},
    ];
  return (
    <>
        <section id="destination" className='bg-[#F8FAFC] border-b border-[#0F172A]'>
            <div className='md:max-w-7xl mx-auto flex flex-col items-center justify-center px-6 md:px-12 py-6 md:py-12'>
                <h2 className='text-[#0F172A] tracking-wider md:leading-16 text-3xl md:text-6xl uppercase mb-3 md:mb-6 text-center'>Top Destination Around The World</h2>
                <p className='text-justify md:text-center text-lg md:text-xl'>Discover which <strong className='text-[#F59E0B]'>Top Destinations</strong> are PERFECT for You to Actually Make <strong className='text-[#F59E0B]'>Your Dreams a Reality</strong>.</p>
                <div className='mt-4 md:mt-12 md:grid grid-cols-2 gap-8'>
                    {destinationList.map(item => (
                    <div key={item.id} className='mt-2 relative transition-transform duration-300 ease-out hover:scale-105'>
                        <img src={item.img} alt={item.title} className='h-60 md:h-80 w-full object-cover rounded-2xl ' />
                        <div className='absolute inset-0 rounded-2xl bg-[#0F172A]/40' />
                        <button className='absolute top-4 right-4 text-center h-8 w-8 border-2 border-[#1E40AF] bg-[#1E40AF] text-white '>{item.id}</button>
                        <div className='absolute bottom-8 left-1/2 -translate-x-1/2'>
                            <div className='flex flex-col items-center'>
                                <span className='text-2xl md:text-3xl tracking-wide text-white whitespace-nowrap mb-3'>{item.title}</span>
                                <Link to={`/${item.slug}`} className='h-12 w-36 cursor-pointer transition-transform duration-300 ease-in-out hover:scale-95 hover:translate-x-1 border-2 border-[#1E40AF] bg-[#1E40AF] text-white flex items-center justify-center gap-2'>Explore <img src={ArrowRightImg} alt="LEarn More Button" className='h-4 w-4 object-contain invert' /> </Link>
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

export default TopDestination
