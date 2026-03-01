import React, { useEffect, useState } from 'react'
import LogoImg from '../../public/Images/oasis-logo.png'
import { Link, useLocation } from 'react-router-dom'
import ArrowDownBtn from '../../public/Icons/down.png'
import PhoneImg from '../../public/Icons/phone.png'
import MenuImg from '../../public/Icons/menu.png'
import PlusImg from '../../public/Icons/add.png'

const Navbar = () => {
    const currentlocation = useLocation();
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [mobileDropdown, setMobileDropdown] = useState(false);
    const [isAtTop, setIsAtTop] = useState(true);
    
    const menuList = [
        {id:"about-us", title: "About Us"},
        {id:"our-services", title: "Our Services"},
        {id:"study-abroad", title: "Study Abroad"},
        {id:"test-preparation", title: "Test Preparation"}
    ];

    const dropDownMenu = [
        {id : "about-us", title : ["About Us", "Message From Director", "Message From Internaional Director"], link : ["/", "/", "/"]  },
        {id : "our-services", title : ["Visa Processing", "Test Preparation", "Course Selection Advice", "Student Education Loan", "An all-inclusive Counseling"], link : ["/", "/", "/" , "/", "/"]  },
        {id : "study-abroad", title : ["Study in Europe", "Study in Australia", "Study in USA", "Study in Asia", "Study in Canada", "Study in New Zealand"], link : ["/", "/", "/", "/", "/", "/"]  },
        {id : "test-preparation", title : ["IELTS Preparation", "PTE Preperation", "TOFEL Preparation", "SAT Preparation", "GRE Preparation"], link : ["/", "/", "/", "/", "/"]  },
      
    ];

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? "hidden" : "auto";
        return ( () =>
            {
                document.body.style.overflow = "auto";

            }
        );
    }, [mobileOpen]);
   
    const handleMobileDropdown = ({item}) => {
        console.log(item.id)
        setActiveDropdown(prev => prev === item.id ? null : item.id);
        setMobileDropdown(prev => !prev);
    };

    useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      scrollY > 20 ? setIsAtTop(false) : setIsAtTop(true);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  return (
  <>
    <nav className={`${ mobileOpen ? "hidden" : "block"} fixed top-0 w-screen shadow-md bg-[#0F172A] text-white ${isAtTop ? "translate-y-0" : "-translate-y-22 md:-translate-y-18"} transition-all duration-500 ease-in-out z-20`}>
        <div className='grid grid-rows-2  '>
            <div className='px-6 md:px-12 py-4 flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 md:h-18 border-b-3 border-gray-500/60'>
                <ul className='flex gap-1 md:gap-2 text-xs md:text-sm'>
                    <li><a href="tel:" className='cursor-pointer' >+977 01-5912596</a></li>
                    <li><a href="tel:" className='cursor-pointer' >+977 01-5915433</a></li>
                    <li><a href="tel:" className='cursor-pointer' >+977 01-5912509</a></li>
                </ul>
                <div className='h-full border-x border-white hidden md:block' />
                <p className='hidden md:block'>Bagbazaar, Near Ratnapark Bridge</p>
                <div className='h-full border-x border-white hidden md:block' />
                <a href="mailto:">info@exmaple.edu.np</a>
            </div>
            <div className='px-6 md:px-12 pt-2 md:pb-4 flex items-center justify-between md:grid grid-cols-[auto_1fr_auto] h-20'>
                <button onClick={() => setMobileOpen(true)} className='md:hidden rounded-full flex items-center justify-center bg-[#1E40AF] h-12 w-12'><img src={MenuImg} alt="Mobile Menu Button" className='h-8 w-8 object-contain invert' /></button>
                <img src={LogoImg} alt="Consultancy Logo" className='h-14 w-36 object-contain' />
                <ul className='hidden md:flex items-center justify-center gap-6 text-lg'>
                    <li><Link className={`hover:text-[#1E40AF] cursor-pointer ${currentlocation.pathname === '/' ? "text-[#1E40AF] text-2xl" : "text-white"}`}>Home</Link></li>
                    {menuList.map((item) => (
                        <li onMouseEnter={() => setActiveDropdown(item.id)} onMouseLeave={() => setActiveDropdown(null)} key={item.id} className='cursor-pointer relative group'> <span className='flex items-center justify-center hover:text-[#1E40AF] gap-2'> {item.title}<img src={ArrowDownBtn} alt="Arrow Down Button" className='h-3 w-3 object-contain transition-transform duration-300 ease-out group-hover:rotate-180 invert' /></span>
                            {activeDropdown === item.id && (<DropdownMenu activeItem={item.id} menuList={dropDownMenu} isMobile={false}  />)}
                        </li>
                    ))}
                    <li><Link className={`hover:text-[#1E40AF] cursor-pointer`}>Gallery</Link></li>
                </ul>
                    <button className='bg-[#1E40AF] h-10 w-30 md:h-14 md:w-42 flex items-center justify-center gap-2 text-white cursor-pointer transition-all duration-300 ease-in hover:scale-95 hover:translate-y-1 text-xs md:text-lg px-2'><img src={PhoneImg} alt="Phone Button" className='invert h-4 w-4 md:h-5 md:w-5 object-contain' /><span>Enquery Now</span></button>
            </div>
        </div>
    </nav>
       {mobileOpen && (
            <>
                <div className='fixed inset-0 bg-[#0F172A]/40 z-40 ' onClick={() => setMobileOpen(false)} />
                <aside className='bg-[#0F172A] text-white fixed top-0 left-0 h-full w-80 py-6 grid grid-rows-[auto_1fr_auto] z-50' >
                    <div className='flex items-center justify-between px-6 '>
                        <Link><img src={LogoImg} alt="Educational Counsaltancy Logo" className='h-16 w-32 object-contain' /></Link>
                        <button onClick={() => setMobileOpen(false)} className='rounded-full flex items-center justify-center bg-[#1E40AF] h-12 w-12'><img src={MenuImg} alt="Mobile Menu Button" className='h-8 w-8 object-contain invert' /></button>
                        
                    </div>
                    <div className='mt-6 border-t pt-4 text-xl px-6'>
                        <ul>
                            <li className='py-4'><Link>Home</Link></li>
                            {menuList.map(item => (
                                <li key={item.id} className='py-4'><span className='flex justify-between'>{item.title} <button onClick={() => handleMobileDropdown({item})}><img src={PlusImg} alt="Plus Button" className={`invert h-4 w-4 object-contain ${activeDropdown === item.id ? "rotate-45" : "rotate-0"} transition-transform duration-300`} /></button></span>
                                    {activeDropdown === item.id && (<DropdownMenu activeItem={item.id} menuList={dropDownMenu} isMobile={true}  />)}
                                </li>
                            ))}
                            <li className='py-4'><Link>Gallery</Link></li>                         
                        </ul>
                    </div>
                  <div className='flex items-center justify-center'>
                    <button className='bg-[#1E40AF] h-14 w-60 flex items-center justify-center gap-2 text-white cursor-pointer transition-all duration-300 ease-in hover:scale-95 hover:translate-y-1 text-lg'><img src={PhoneImg} alt="Phone Button" className='invert h-6 w-6 md:h-5 md:w-5 object-contain' /><span>Enquiry Now</span></button>
                  </div>
                </aside>
            </>
        )}
  </>
  )
}

export default Navbar

function DropdownMenu({ activeItem, menuList , isMobile }) {
  const filteredMenu = menuList.find(
    (item) => item.id === activeItem
  );

  if (!filteredMenu) {
    return (
      <ul className="absolute top-7 left-1/2 -translate-x-1/2 bg-[#0F172A] text-white px-4 py-6 w-56 border-t-2 border-white rounded-md">
        <li>No Content Available</li>
      </ul>
    );
  }

  return (
    <ul className={` ${ isMobile ? "text-sm mt-2" : " absolute top-7 left-1/2 -translate-x-1/2 bg-[#0F172A] text-white w-64 rounded-md shadow-lg"}`}>
      {filteredMenu.title.map((title, index) => (
        <li key={index} className={`${ isMobile ? "border-b border-gary-500 py-4 " : "mt-2 border-b border-gray-500 py-4 px-4"}`}>
          <Link
            to={filteredMenu.link[index]}
            className="hover:text-[#1E40AF] transition"
          >
            {title}
          </Link>
        </li>
      ))}
    </ul>
  );
}