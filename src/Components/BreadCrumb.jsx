import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import Image from '../../public/Images/About-us/introduction.jpg'
import PointerImg from '../../public/Icons/diamond.png'

const BreadCrumb = ({setTitle}) => {
    const currentLocation = useLocation();

  return (
  <>
    <div className='relative'>
        <img src={Image} alt="Background Image" className='w-full h-80 md:h-100 object-cover' />
        <div className='absolute inset-0 bg-[#0f172a]/80' />
        <div className='absolute bottom-4 flex flex-col px-6 py-6 md:py-12 md:px-16'>
            <h2 className='text-white text-3xl md:text-6xl mb-3 tracking-wider uppercase'>{setTitle}</h2>
            <ul className='text-white text-xl flex items-center gap-4'>
                <li><Link to={'/'} className='cursor-pointer'>Home</Link></li>
                <li className='flex items-center gap-4'><img src={PointerImg} alt="Diamond Image" className='h-4 w-4 object-contain invert' /> <Link className={`${currentLocation.pathname.includes("/introduction") && "text-[#f59e0b]"}`} >{setTitle}</Link> </li>
            </ul>
        </div>
    </div>
  </>
  )
}

export default BreadCrumb
