import React from "react";
import IntroImage from "../../../public/Images/Home/placeholder.jpg";

const Introduction = () => {
  return (
    <section
      id="introducation"
      className="bg-[#F8FAFC] border-b border-[#0F172A]"
    >
      <div className="relative max-w-7xl mx-auto px-6 py-16 md:px-12 md:py-24 items-center ">
         <span className="text-[#0F172A] text-sm md:text-base font-semibold uppercase tracking-widest mb-2">Welcome to</span>
          <h2 className="text-[#0F172A] tracking-wide leading-tight md:leading-snug text-3xl sm:text-4xl md:text-5xl uppercase mb-4 font-semibold">
            Albatross Insights Private Limited
          </h2>
          <div className="w-16 h-1 bg-[#f59e0b] mb-12 rounded-full" />
       <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
         <div className="relative">
          <div className="absolute -top-6 -left-4 md:-left-6 h-120 md:h-150 w-full md:w-120  border-2 border-[#1E40AF] rounded-xl pointer-events-none" />
          <img
            src={IntroImage}
            alt="Managing Directors of Albatross Insights"
            className="relative h-120 md:h-150 w-full md:w-130 object-cover rounded-xl shadow-xl"
          />
        </div>
        <div className="flex flex-col">
         
          <p className="text-justify leading-7 mb-3">
            Albatross Insights Private Limited is a Kathmandu-based
            international education advisory firm specializing in academic
            placement and institutional collaboration with leading universities
            in Russia. We ensure authentic admissions, compliant documentation,
            and comprehensive visa facilitation.
          </p>
          <p className="text-justify leading-7 mb-3">
            We operate with a commitment to
            ethical advisory practices, regulatory compliance, and long-term
            academic partnerships. Our objective is to build sustainable
            academic bridges between Nepal and globally recognized institutions.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div className="p-5 rounded-xl bg-white border border-[#E2E8F0] shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-6 bg-[#f59e0b] rounded-full" />
                <h3 className="text-lg font-bold text-[#0F172A] uppercase tracking-wide">Vision</h3>
              </div>
              <p className="text-[#475569] text-sm leading-6">
                To establish a trusted academic bridge between Nepal and globally recognized
                universities through ethical guidance and structured collaboration.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-white border border-[#E2E8F0] shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-6 bg-[#1E40AF] rounded-full" />
                <h3 className="text-lg font-bold text-[#0F172A] uppercase tracking-wide">Mission</h3>
              </div>
              <p className="text-[#475569] text-sm leading-6">
                To deliver accessible, affordable, and internationally credible higher education
                opportunities through transparent processes and professional support.
              </p>
            </div>
          </div>
          <button className="bg-[#1E40AF] text-white text-center px-4 py-2 mt-6 h-12 w-36 cursor-pointer transition-all duration-300 hover:bg-[#1d3a9e] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0">
            Read More
          </button>
        </div>
       </div>
      </div>
    </section>
  );
};

export default Introduction;
