import React from 'react'
import ContactImg from '../../../public/Images/contact-img.webp'

const GetInTouch = () => {
  return (
   <>
    <section id="get-in-touch" className='py-6 md:py-12 bg-[#F8FAFC]'>
        <div className='md:max-w-7xl mx-auto px-6 md:px-12'>
            <h2 className='text-center text-3xl md:text-6xl tracking-wider md:leading-16 text-[#0F172A] uppercase'>Get in touch with us</h2>
            <p className='text-lg md:text-2xl mt-3 text-center'>We value your <strong className='text-[#F59E0B]'>Inquiries</strong>, send us a <strong className='text-[#F59E0B]'>Message</strong> and we'll get back to you.</p>

            <div className='mt-2 md:mt-12 md:grid grid-cols-2 gap-12'>
                <img src={ContactImg} alt="Contact Image" className='mt-4 h-100 md:h-200 w-full object-cover rounded-md' />
                <div className='bg-[#F8FAFC] border-t-8 border-[#0F172A] rounded-2xl shadow-md mt-4'>
                    <form className='px-4 py-12 flex flex-col items-center' >
                        <h3 className='text-2xl md:text-4xl tracking-wider mb-8'>Contact Form</h3>
                        <input type="text" placeholder='Full Name' className='outline-none w-80 md:w-120 bg-gray-300 px-4 text-black h-14 mb-10' />
                        <input type="text" placeholder='Email Address' className='outline-none w-80 md:w-120 bg-gray-300 px-4 text-black h-14 mb-10' />
                        <input type="text" placeholder='Mobile Number' className='outline-none w-80 md:w-120 bg-gray-300 px-4 text-black h-14 mb-10' />
                        <select type="text" className='outline-none w-80 md:w-120 bg-gray-300 px-4 text-black h-14 mb-10' >
                            <option value="">Select Nearest Office</option>
                            <option value="">Hello Message</option>
                            <option value="">Hello Message2</option>
                            <option value="">Hello Message3</option>
                        </select>
                        <select type="text" className='outline-none w-80 md:w-120 bg-gray-300 px-4 text-black h-14 mb-10' >
                            <option value="">Select Perfer Study Destination</option>
                            <option value="">Study In USA</option>
                            <option value="">Study In Canada</option>
                            <option value="">Study In Australia</option>
                            <option value="">Study In Japan</option>
                        </select>
                        <div className='flex items-center justify-center gap-4 px-4 md:px-8 bg-[#1E40AF]/60 py-4 rounded-lg w-80 md:w-120 text-white'>
                            <input type="checkbox" className='h-10 w-10' id='checkbox' />
                            <label htmlFor="checkbox" className='text-sm md:text-md'>Yes, I would like to receive information on study abroad news and events from <strong className='text-[#F59E0B] uppercase'>Oasis</strong>.</label>
                        </div>
                        <button className='flex items-center justify-center bg-[#1E40AF] w-80 md:w-48 h-14 mt-6 text-white text-xl cursor-pointer transition-transform duration-300 ease-in hover:scale-95 hove:translate-x-1'>Submit</button>
                    </form>
                </div>
            </div>
        </div>
    </section>
   </>
  )
}

export default GetInTouch
