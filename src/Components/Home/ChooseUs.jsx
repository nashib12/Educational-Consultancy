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
        {id : 1, img : ServiceImage1, title : "Globally recognized degrees", desc : "Earn credentials accepted by employers and institutions worldwide."},
        {id : 2, img : ServiceImage2, title : "Affordable tuition structures", desc : "World-class education at a fraction of Western university costs."},
        {id : 3, img : ServiceImage3, title : "English-medium programs available", desc : "Full degree programs taught in English, no language barrier."},
        {id : 4, img : ServiceImage4, title : "Advanced research and laboratory infrastructure", desc : "State-of-the-art labs and research centers at your disposal."},
        {id : 5, img : ServiceImage5, title : "Strong medical and technical education framework", desc : "Russia's MBBS and engineering programs rank among the world's finest."},
        {id : 6, img : ServiceImage6, title : "Multicultural student environment", desc : "Study alongside peers from 150+ countries in a vibrant community."}
    ];

  return (
    <>
        <section id="choose-us" className='px-6 md:px-12 border-b border-[#0F172A] bg-[#F8FAFC]'>
            <div className='max-w-7xl mx-auto py-12 md:py-24 flex flex-col'>
                <h2 className='text-[#0F172A] text-3xl md:text-5xl md:tracking-wider uppercase mb-3'>Why Study in <strong className='text-[#f59e0b]'>Russia</strong> ?</h2>
                <p className='text-sm md:text-lg mb-4'>Discover world-class universities, cutting-edge research, and a transformative academic experience.</p>
                 <div className="w-16 h-1 bg-[#f59e0b] mb-6 rounded-full" />
                <div className='mt-2 md:mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
                    {serviceList.map(item => (
                    <div key={item.id} className='relative md:border-l-6 border-t-6 md:border-t-0 border-[#0F172A] rounded-xl shadow-sm h-48 w-full mt-4 bg-[#f8fafc]'>
                        <button className='absolute top-4 right-4 bg-[#1e40af] text-white rounded-md h-8 w-8 flex items-center justify-center opacity-80'>0{item.id}</button>
                        <div className='grid grid-cols-[auto_1fr] gap-6 py-8 px-8 items-center'>
                            <div className='flex items-center justify-center rounded-lg bg-[#f59e0b] h-12 w-12 md:h-16 md:w-16'><img src={item.img} alt="Why Choose us" className='h-6 w-6 md:h-10 md:w-10 object-contain' /></div>
                            <div className='flex flex-col items-start gap-2'>
                                <h3 className='text-[#0f172a] text-xl md:tracking-wider'>{item.title}</h3>
                                <p className='text-sm line-clamp-2'>{item.desc}</p>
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
