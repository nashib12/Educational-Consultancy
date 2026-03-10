import React from 'react'
import ArrowImg from '../../../public/Icons/right-arrow.png'

const ComplianceSection = () => {
  return (
   <section id='compliance' className='py-12 md:py-24 border-b border-[#0F172A] bg-[#f8fafc]'>
        <div className='max-w-7xl mx-auto px-6 md:px-12'>
            <div className='border border-[#0f172a] flex items-center justify-center w-66 h-8 rounded-full gap-3 mb-3'>
                <span className='text-sm'>NP</span>
                <span className='border-l pl-4'>NEPAL</span>
                <img src={ArrowImg} alt="Arrow Image" className='h-3 w-3 object-contain' />
                <span className='text-sm'>RU</span>
                <span className='border-l pl-4'>RUSSIA</span>
            </div>
            <h2 className='text-[#0F172A] tracking-wide leading-tight md:leading-snug text-2xl sm:text-3xl md:text-5xl uppercase mb-4'>Our Commitment to <strong className='text-[#f59e0b]'>Compliance & Transparency</strong></h2>
            <div className="w-16 h-1 bg-[#f59e0b] mb-6 rounded-full" />
            <p className="text-lg leading-7 mb-12">We hold ourselves to the highest standards of honesty, security, and professional integrity because your future deserves nothing less.</p>
            <div className='flex items-center justify-center'>
               <div className='grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-12 text-center'>
                    <div className='flex flex-col items-center justify-center px-3 py-4 md:px-6 md:py-8 bg-[#f8fafc] border border-[#E2E8F0] shadow-sm rounded-xl'>
                        <h3 className='mb-2 md:mb-3 text-4xl font-semibold text-[#f59e0b]'>100%</h3>
                        <strong className='text-xl mb-1'>Fee Transparency</strong>
                        <span>Full Cost Disclosed Up-front</span>
                    </div>
                    <div className='flex flex-col items-center justify-center px-3 py-4 md:px-6 md:py-8 bg-[#f8fafc] border border-[#E2E8F0] shadow-sm rounded-xl'>
                        <h3 className='mb-2 md:mb-3 text-4xl font-semibold text-[#f59e0b]'>12+</h3>
                        <strong className='text-xl mb-1'>Partner Universities</strong>
                        <span>MoU-verified Institutions</span>
                    </div>
                    <div className='flex flex-col items-center justify-center px-3 py-4 md:px-6 md:py-8 bg-[#f8fafc] border border-[#E2E8F0] shadow-sm rounded-xl'>
                        <h3 className='mb-2 md:mb-3 text-4xl font-semibold text-[#f59e0b]'>0</h3>
                        <strong className='text-xl mb-1'>Hidden Charges</strong>
                        <span>No post-payment surprises</span>
                    </div>
                    <div className='flex flex-col items-center justify-center px-3 py-4 md:px-6 md:py-8 bg-[#f8fafc] border border-[#E2E8F0] shadow-sm rounded-xl'>
                        <h3 className='mb-2 md:mb-3 text-4xl font-semibold text-[#f59e0b]'>5000+</h3>
                        <strong className='text-xl mb-1'>Students Placed</strong>
                        <span>Across Russia Since 2015</span>
                    </div>
               </div>
            </div>
        </div>
   </section>
  )
}

export default ComplianceSection
