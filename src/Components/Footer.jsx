import React from "react";
import LogoImg from "../../public/Images/nav-logo.png";
import { Link } from "react-router-dom";
import EnvelopeImg from "../../public/Icons/envelope.png";
import FacebookImg from "../../public/Icons/facebook.png";
import YoutubeImg from "../../public/Icons/youtube.png";
import InstagramImg from "../../public/Icons/instagram.png";
import TikTokImg from "../../public/Icons/tik-tok.png";
import PhoneImg from "../../public/Icons/phone.png";

const Footer = () => {
  return (
    <footer className="bg-[#0F172A]">
      <div className="px-6 md:px-12 pt-6 md:pt-12 grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-16 ">
        <div className=" text-white mt-8 md:mt-0">
          <Link className="cursor-pointer ">
            <img
              src={LogoImg}
              alt="Oasis Logo"
              className="mb-4 h-24 w-48 object-cover shadow-xl rounded-2xl"
            />
          </Link>
          <p className="leading-6 mb-8 text-sm">
            Albatross Insights Private Limited is a Kathmandu-based
            international education advisory firm specializing in academic
            placement and institutional collaboration with leading universities
            in Russia.
          </p>

          <div className="flex gap-4 ">
            <Link>
              <button className="bg-[#F59E0B] rounded-lg h-8 w-8 flex items-center justify-center cursor-pointer">
                <img
                  src={FacebookImg}
                  alt="Facebook"
                  className="h-5 w-5 object-contain"
                />
              </button>
            </Link>
            <Link>
              <button className="bg-[#F59E0B] rounded-lg h-8 w-8 flex items-center justify-center cursor-pointer">
                <img
                  src={InstagramImg}
                  alt="Instagram"
                  className="h-5 w-5 object-contain"
                />
              </button>
            </Link>
            <Link>
              <button className="bg-[#F59E0B] rounded-lg h-8 w-8 flex items-center justify-center cursor-pointer">
                <img
                  src={TikTokImg}
                  alt="Tik-Tok"
                  className="h-5 w-5 object-contain"
                />
              </button>
            </Link>
            <Link>
              <button className="bg-[#F59E0B] rounded-lg h-8 w-8 flex items-center justify-center cursor-pointer">
                <img
                  src={YoutubeImg}
                  alt="Youtube"
                  className="h-5 w-5 object-contain"
                />
              </button>
            </Link>
          </div>
        </div>
        <div className="mt-6">
          <h3 className="text-white text-lg md:text-xl mb-3 tracking-wider">
            Navigation Link
          </h3>
          <div className="bg-[#F59E0B] rounded-full w-14 h-1 mb-6" />
          <ul className=" text-gray-400 ml-2">
            <li className="mb-2 w-fit transition-transform duration-100 ease-in-out hover:translate-x-1 cursor-pointer  hover:text-[#F59E0B]">
              <Link to={"/"}>Home</Link>
            </li>
            <li className="mb-2 w-fit transition-transform duration-100 ease-in-out hover:translate-x-1 cursor-pointer  hover:text-[#F59E0B]">
              <Link>About Us</Link>
            </li>
            <li className="mb-2 w-fit transition-transform duration-100 ease-in-out hover:translate-x-1 cursor-pointer  hover:text-[#F59E0B]">
              <Link>Notice</Link>
            </li>
            <li className="mb-2 w-fit transition-transform duration-100 ease-in-out hover:translate-x-1 cursor-pointer  hover:text-[#F59E0B]">
              <Link>Gallery</Link>
            </li>
            <li className="mb-2 w-fit transition-transform duration-100 ease-in-out hover:translate-x-1 cursor-pointer  hover:text-[#F59E0B]">
              <Link>Our Blogs</Link>
            </li>
            <li className="w-fit transition-transform duration-100 ease-in-out hover:translate-x-1 cursor-pointer  hover:text-[#F59E0B]">
              <Link>Contact Us</Link>
            </li>
          </ul>
        </div>
        <div className="mt-6">
          <h3 className="text-white text-lg md:text-xl mb-3 tracking-wider">
            Test Preparation
          </h3>
          <div className="bg-[#F59E0B] rounded-full w-14 h-1 mb-6" />
          <ul className=" text-gray-400 ml-2">
            <li className="mb-2 w-fit transition-transform duration-100 ease-in-out hover:translate-x-1 cursor-pointer  hover:text-[#F59E0B]">
              <Link>IELTS Preparation</Link>
            </li>
            <li className="mb-2 w-fit transition-transform duration-100 ease-in-out hover:translate-x-1 cursor-pointer  hover:text-[#F59E0B]">
              <Link>PTE Preparation</Link>
            </li>
            <li className="mb-2 w-fit transition-transform duration-100 ease-in-out hover:translate-x-1 cursor-pointer  hover:text-[#F59E0B]">
              <Link>SAT Preparation</Link>
            </li>
            <li className="mb-2 w-fit transition-transform duration-100 ease-in-out hover:translate-x-1 cursor-pointer  hover:text-[#F59E0B]">
              <Link>TOEFEL Preparation</Link>
            </li>
            <li className="w-fit transition-transform duration-100 ease-in-out hover:translate-x-1 cursor-pointer  hover:text-[#F59E0B]">
              <Link>GRE Preparation</Link>
            </li>
          </ul>
        </div>
        <div className="mt-6">
          <h3 className="text-white text-lg md:text-xl mb-3 tracking-wider">
            Contact Info
          </h3>
          <div className="bg-[#F59E0B] rounded-full w-14 h-1 mb-6" />
          <div className="flex gap-2 mb-4 text-gray-400 transition-transform duration-100 ease-in-out hover:translate-x-1">
            <img
              src={PhoneImg}
              alt="Encelope"
              className="h-6 w-6 object-contain invert"
            />
            <a href="tel:" className="cursor-pointer">
              +977 xx-xxxxxxx
            </a>
          </div>
          <div className="flex items-center justify-start gap-2 mb-4 text-gray-400 transition-transform duration-100 ease-in-out hover:translate-x-1">
            <img
              src={EnvelopeImg}
              alt="Encelope"
              className="h-6 w-6 object-contain invert"
            />
            <a
              href="mailto:info@albatrossinsights.com"
              className="cursor-pointer"
            >
              info@albatrossinsights.com
            </a>
          </div>
          <div className="flex items-center justify-start gap-2 mb-4 text-gray-400 transition-transform duration-100 ease-in-out hover:translate-x-1">
            <img
              src={EnvelopeImg}
              alt="Encelope"
              className="h-6 w-6 object-contain invert"
            />
            <a
              href="mailto:admissions@albatrossinsights.com"
              className="cursor-pointer"
            >
              admissions@albatrossinsights.com
            </a>
          </div>
          <div className="flex items-center justify-start gap-2 mb-4 text-gray-400 transition-transform duration-100 ease-in-out hover:translate-x-1">
            <img
              src={EnvelopeImg}
              alt="Encelope"
              className="h-6 w-6 object-contain invert"
            />
            <a
              href="mailto:partnerships@albatrossinsights.com"
              className="cursor-pointer"
            >
              partnerships@albatrossinsights.com
            </a>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center py-6 border-b-2 border-gray-500">
        <p className="text-white text-xl tracking-wider">Opening Hour: Sunday – Friday | 10:00 AM – 6:00 PM (NST)</p>
      </div>
      <div className="px-6 md:px-12 py-6 text-white text-center">
        Copyright {new Date().getFullYear()}. All Rights Resesrved. Crafted by
        &nbsp;
        <a
          href="https://sait.com.np/"
          target="blank"
          className="text-[#F59E0B] cursor-pointer"
        >
          S.A I.T Solution Nepal
        </a>
      </div>
    </footer>
  );
};

export default Footer;
