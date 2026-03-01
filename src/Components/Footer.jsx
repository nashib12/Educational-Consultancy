import React from 'react'
import LogoImg from '../../public/Images/logo.jpeg'
import { Link } from 'react-router-dom'
import EnvelopeImg from '../../public/Icons/envelope.png'
import WebsiteImg from '../../public/Icons/internet.png'
import FacebookImg from '../../public/Icons/facebook.png'
import YoutubeImg from '../../public/Icons/youtube.png'
import InstagramImg from '../../public/Icons/instagram.png'
import TikTokImg from '../../public/Icons/tik-tok.png'

const Footer = () => {

  return (
    <>
        <footer className='bg-[#0F172A]'>
            <div className='px-6 md:px-12 py-6 md:py-12 md:grid grid-cols-[1fr_1fr_1fr_1fr] gap-24 border-b-2 border-gray-500'>
                <div className=' text-white mt-8 md:mt-0'>
                    <Link className='cursor-pointer '><img src={LogoImg} alt="Oasis Logo" className='mb-6 h-36 w-72 object-cover shadow-xl rounded-2xl' /></Link>
                    <div className='flex gap-2 mb-4 whitespace-nowrap text-xs'>
                        <a href="" className='cursor-pointer'>+977 01-5912596</a>
                        <a href="" className='cursor-pointer'>+977 01-5915433</a>
                        <a href="" className='cursor-pointer'>+977 01-5912509</a>
                    </div>
                    <div className='flex items-center justify-start gap-2 mb-4'>
                        <img src={EnvelopeImg} alt="Encelope" className='h-6 w-6 object-contain invert' />
                        <a href="mailto:" className='cursor-pointer'>info@example.edu.np</a>
                    </div>
                    <div className='flex items-center justify-start gap-2'>
                        <img src={WebsiteImg} alt="Encelope" className='h-6 w-6 object-contain invert' />
                        <a href="https://oasis.edu.np/" className='cursor-pointer' target='blank'>https://oasis.edu.np</a>
                    </div>
                    <div className='flex items-center justify-start gap-4 mt-4'>
                       <Link><button className='bg-[#1E40AF] rounded-full h-8 w-8 flex items-center justify-center cursor-pointer'><img src={FacebookImg} alt="Facebook" className='h-4 w-4 object-contain invert' /></button></Link>
                       <Link><button className='bg-[#1E40AF] rounded-full h-8 w-8 flex items-center justify-center cursor-pointer'><img src={InstagramImg} alt="Instagram" className='h-4 w-4 object-contain invert' /></button></Link>
                       <Link><button className='bg-[#1E40AF] rounded-full h-8 w-8 flex items-center justify-center cursor-pointer'><img src={TikTokImg} alt="Tik-Tok" className='h-4 w-4 object-contain invert' /></button></Link>
                       <Link><button className='bg-[#1E40AF] rounded-full h-8 w-8 flex items-center justify-center cursor-pointer'><img src={YoutubeImg} alt="Youtube" className='h-4 w-4 object-contain invert' /></button></Link>
                    </div>

                </div>
                <div className='mt-8 md:mt-0'>
                    <h3 className='text-[#F59E0B] text-xl md:text-2xl mb-5 tracking-wider'>Useful Links</h3>
                    <ul className='text-lg md:text-xl text-white ml-2'>
                        <li className='mb-3 cursor-pointer transition-all duration-300 ease-in-out hover:text-[#1E40AF] hover:scale-110 hover:-translate-y-0.5'><Link >Home</Link></li>
                        <li className='mb-3 cursor-pointer transition-all duration-300 ease-in-out hover:text-[#1E40AF] hover:scale-110 hover:-translate-y-0.5'><Link >About Us</Link></li>
                        <li className='mb-3 cursor-pointer transition-all duration-300 ease-in-out hover:text-[#1E40AF] hover:scale-110 hover:-translate-y-0.5'><Link >Notice</Link></li>
                        <li className='mb-3 cursor-pointer transition-all duration-300 ease-in-out hover:text-[#1E40AF] hover:scale-110 hover:-translate-y-0.5'><Link >Gallery</Link></li>
                        <li className='mb-3 cursor-pointer transition-all duration-300 ease-in-out hover:text-[#1E40AF] hover:scale-110 hover:-translate-y-0.5'><Link >Our Blogs</Link></li>
                        <li className='mb-3 cursor-pointer transition-all duration-300 ease-in-out hover:text-[#1E40AF] hover:scale-110 hover:-translate-y-0.5'><Link >Contact Us</Link></li>
                    </ul>
                </div>
                <div className='mt-8 md:mt-0'>
                    <h3 className='text-[#F59E0B] text-xl md:text-2xl mb-5 tracking-wider'>Test Preparation</h3>
                    <ul className='text-lg md:text-xl text-white ml-2'>
                        <li className='mb-3 cursor-pointer transition-all duration-300 ease-in-out hover:text-[#1E40AF] hover:scale-110 hover:-translate-y-0.5'><Link >IELTS Preparation</Link></li>
                        <li className='mb-3 cursor-pointer transition-all duration-300 ease-in-out hover:text-[#1E40AF] hover:scale-110 hover:-translate-y-0.5'><Link >PTE Preparation</Link></li>
                        <li className='mb-3 cursor-pointer transition-all duration-300 ease-in-out hover:text-[#1E40AF] hover:scale-110 hover:-translate-y-0.5'><Link >SAT Preparation</Link></li>
                        <li className='mb-3 cursor-pointer transition-all duration-300 ease-in-out hover:text-[#1E40AF] hover:scale-110 hover:-translate-y-0.5'><Link >TOEFEL Preparation</Link></li>
                        <li className='mb-3 cursor-pointer transition-all duration-300 ease-in-out hover:text-[#1E40AF] hover:scale-110 hover:-translate-y-0.5'><Link >GRE Preparation</Link></li>
                    </ul>
                </div>
                <div className='mt-8 md:mt-0'>
                    <h3 className='text-[#F59E0B] text-2xl mb-5 tracking-wider'>Visit Our Facebook Page</h3>
               
                </div>
            </div>
            <div className='px-6 md:px-12 py-6 text-white text-center'>
               Copyright {new Date().getFullYear()}. All Rights Resesrved. Crafted by &nbsp;<a href="https://sait.com.np/" target='blank' className='text-[#F59E0B] cursor-pointer'>SA.IT.Solutions Nepal</a>
            </div>
        </footer>
    </>
  )
}

export default Footer
