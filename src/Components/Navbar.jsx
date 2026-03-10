import React, { useEffect, useState } from "react";
import LogoImg from "../../public/Images/nav-logo.png";
import { Link, useLocation } from "react-router-dom";
import ArrowDownBtn from "../../public/Icons/down.png";
import PhoneImg from "../../public/Icons/phone.png";
import MenuImg from "../../public/Icons/menu.png";
import PlusImg from "../../public/Icons/add.png";

const Navbar = () => {
  const currentlocation = useLocation();
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);

  const menuList = [
    { id: "about-us", title: "About Us" },
    { id: "our-services", title: "Our Services" },
    { id: "test-preparation", title: "Test Preparation" },
  ];

  const dropDownMenu = [
    {
      id: "about-us",
      title: ["Introduction", "Objectives", "Gallery"],
      link: ["/introduction", "/", "/"],
    },
    {
      id: "our-services",
      title: [
        "Visa Processing",
        "Course Selection Advice",
        "Student Education Loan",
        "An all-inclusive Counseling",
      ],
      link: ["/", "/", "/", "/"],
    },
    {
      id: "test-preparation",
      title: [
        "IELTS Preparation",
        "PTE Preperation",
        "TOFEL Preparation",
        "SAT Preparation",
        "GRE Preparation",
      ],
      link: ["/", "/", "/", "/", "/"],
    },
  ];

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [mobileOpen]);

  const handleMobileDropdown = ({ item }) => {
    console.log(item.id);
    setActiveDropdown((prev) => (prev === item.id ? null : item.id));
    setMobileDropdown((prev) => !prev);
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
      <nav
        className={`${mobileOpen ? "hidden" : "block"} fixed top-0 w-screen shadow-md bg-[#0F172A] text-white ${isAtTop ? "md:translate-y-0" : "md:-translate-y-14"} transition-all duration-500 ease-in-out z-20`}
      >
          <div className="hidden px-6 md:px-12 py-4 md:flex items-center justify-center gap-4 border-b-3 border-gray-500/60">
            <a href="tel:" className="cursor-pointer border-r pr-4">
              +977 xx-xxxxxxx
            </a>
            <p className="hidden md:block border-r pr-4">Kathmandu, Nepal</p>
            <a href="mailto:info@albatrossinsights.com" className="md:border-r md:pr-4">
              info@albatrossinsights.com
            </a>
            <a href="mailto:admissions@albatrossinsights.com" className="hidden md:block border-r pr-4">
              admissions@albatrossinsights.com
            </a>
            <a href="mailto:partnerships@albatrossinsights.com" className="hidden md:block">
              partnerships@albatrossinsights.com
            </a>
          </div>
          <div className="px-6 md:px-12 py-4 flex items-center justify-between md:grid grid-cols-[auto_1fr_auto]">
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden rounded-full flex items-center justify-center bg-[#1E40AF] h-12 w-12"
            >
              <img
                src={MenuImg}
                alt="Mobile Menu Button"
                className="h-8 w-8 object-contain invert"
              />
            </button>
            <Link to={'/'}>
              <img
              src={LogoImg}
              alt="Consultancy Logo"
              className=" w-36 h-16 object-cover rounded-md"
            />
            </Link>
            <ul className="hidden md:flex items-center justify-center gap-12">
              <li>
                <Link to={'/'}
                  className={`hover:text-[#1E40AF] cursor-pointer ${currentlocation.pathname === "/" ? "text-[#1E40AF]" : "text-white"}`}
                >
                  Home
                </Link>
              </li>
              {menuList.map((item) => (
                <li
                  onMouseEnter={() => setActiveDropdown(item.id)}
                  onMouseLeave={() => setActiveDropdown(null)}
                  key={item.id}
                  className="cursor-pointer relative group"
                >
                  {" "}
                  <span className="flex items-center justify-center hover:text-[#1E40AF] gap-3">
                    {" "}
                    {item.title}
                    <img
                      src={ArrowDownBtn}
                      alt="Arrow Down Button"
                      className="h-2 w-2 object-contain transition-transform duration-300 ease-out group-hover:rotate-180 invert"
                    />
                  </span>
                  {activeDropdown === item.id && (
                    <DropdownMenu
                      activeItem={item.id}
                      menuList={dropDownMenu}
                      isMobile={false}
                    />
                  )}
                </li>
              ))}
              <li>
                <Link className={`hover:text-[#1E40AF] cursor-pointer`}>
                  Gallery
                </Link>
              </li>
            </ul>
            <button className="bg-[#1E40AF] h-12 w-42 hidden md:flex items-center justify-center gap-2 text-white cursor-pointer transition-all duration-300 ease-in-out hover:-translate-y-0.5 active:translate-y-0">
              <img
                src={PhoneImg}
                alt="Phone Button"
                className="invert h-4 w-4 object-contain"
              />
              <span className="text-sm">Enquery Now</span>
            </button>
          </div>
      </nav>
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 bg-[#0F172A]/40 z-40 "
            onClick={() => setMobileOpen(false)}
          />
          <aside className="bg-[#0F172A] text-white fixed top-0 left-0 h-full w-80 py-6 grid grid-rows-[auto_1fr_auto] z-50">
            <div className="flex items-center justify-between px-6 ">
              <Link to={'/'}>
                <img
                  src={LogoImg}
                  alt="Educational Counsaltancy Logo"
                  className="h-16 w-32 object-contain"
                />
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                className="rounded-full flex items-center justify-center bg-[#1E40AF] h-12 w-12"
              >
                <img
                  src={MenuImg}
                  alt="Mobile Menu Button"
                  className="h-8 w-8 object-contain invert"
                />
              </button>
            </div>
            <div className="mt-6 border-t pt-4 px-6">
              <ul>
                <li className="py-4">
                  <Link to={'/'}>Home</Link>
                </li>
                {menuList.map((item) => (
                  <li key={item.id} className="py-4">
                    <span className="flex justify-between">
                      {item.title}{" "}
                      <button onClick={() => handleMobileDropdown({ item })}>
                        <img
                          src={PlusImg}
                          alt="Plus Button"
                          className={`invert h-4 w-4 object-contain ${activeDropdown === item.id ? "rotate-45" : "rotate-0"} transition-transform duration-300`}
                        />
                      </button>
                    </span>
                    {activeDropdown === item.id && (
                      <DropdownMenu
                        activeItem={item.id}
                        menuList={dropDownMenu}
                        isMobile={true}
                      />
                    )}
                  </li>
                ))}
                <li className="py-4">
                  <Link>Gallery</Link>
                </li>
              </ul>
            </div>
            <div className="flex items-center justify-center">
              <button className="bg-[#1E40AF] h-14 w-60 flex items-center justify-center gap-2 text-white">
                <img
                  src={PhoneImg}
                  alt="Phone Button"
                  className="invert h-6 w-6 object-contain"
                />
                <span>Enquiry Now</span>
              </button>
            </div>
          </aside>
        </>
      )}
    </>
  );
};

export default Navbar;

function DropdownMenu({ activeItem, menuList, isMobile }) {
  const filteredMenu = menuList.find((item) => item.id === activeItem);

  if (!filteredMenu) {
    return (
      <ul className="absolute top-7 left-1/2 -translate-x-1/2 bg-[#0F172A] text-white px-4 py-6 w-56 border-t-2 border-white rounded-md">
        <li>No Content Available</li>
      </ul>
    );
  }

  return (
    <ul
      className={` ${isMobile ? "text-sm mt-2" : " absolute top-7 left-1/2 -translate-x-1/2 bg-[#0F172A] text-white w-64 rounded-md shadow-lg"}`}
    >
      {filteredMenu.title.map((title, index) => (
        <li
          key={index}
          className={`${isMobile ? "border-b border-gary-500 py-4 " : "mt-2 border-b border-gray-500 py-4 px-4"}`}
        >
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
