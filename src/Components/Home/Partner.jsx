import React from 'react'
import RightArrowImg from '../../../public/Icons/right-arrow.png'
import PartnerImg1 from '../../../public/Images/Partners/partner1.png'
import PartnerImg2 from '../../../public/Images/Partners/partner2.png'
import PartnerImg3 from '../../../public/Images/Partners/partner3.png'
import PartnerImg4 from '../../../public/Images/Partners/partner4.png'
import PartnerImg5 from '../../../public/Images/Partners/partner5.png'
import { Link } from 'react-router-dom'

const Partner = () => {
    const partnerList = [
        {id : 1, img : PartnerImg1, desc : "University Partner"},
        {id : 2, img : PartnerImg2, desc : "University Partner"},
        {id : 3, img : PartnerImg3, desc : "University Partner"},
        {id : 4, img : PartnerImg4, desc : "University Partner"},
        {id : 5, img : PartnerImg5, desc : "University Partner"},
    ]
  return (
    <>
        <section id="partners" className='py-6 md:py-12 border-b border-[#0F172A] bg-[#F8FAFC]'>
            <div className='md:max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-center flex-col text-center'>
                <h2 className='text-3xl md:text-6xl text-[#0F172A] tracking-wider md:leading-16 uppercase'>Our University Partner</h2>
                <p className='mt-3 tracking-wide text-xl md:text-2xl'>Trusted by leading <strong className='text-[#F59E0B]'>Institutions</strong> worldwide</p>
                <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-4 md:mt-8'>
                    {partnerList.map(item => (
                        <img key={item.id} src={item.img} alt={item.desc} className='h-36 w-full object-contain mt-4 transition-transform duration-300 ease-out hover:scale-105' />
                    ))}
                </div>
                <Link className='mt-4 md:mt-8 cursor-pointer h-16 w-56 px-2 bg-[#1E40AF] border border-[#1E40AF] flex items-center justify-center gap-2 transition-transform duration-300 ease-in hover:scale-95 hover:translate-x-1 text-white'>View all Partners <img src={RightArrowImg} alt="Arrow Button" className='h-4 w-4 object-contain invert' /> </Link>
            </div>
        </section>
    </>
  )
}

export default Partner
