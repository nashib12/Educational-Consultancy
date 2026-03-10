import React, { useState } from "react";
import ButtonImg from '../../../public/Icons/add.png'

const FaqsSection = () => {
  const faqList = [
    {
      id: 1,
      question:
        "Are Russian degrees internationally recognized?",
      content:
        "Yes, many Russian universities hold global accreditation and recognition.",
    },
    {
      id: 2,
      question:
        "Are English-medium programs available?",
      content:
        "Yes, especially in Medicine, Engineering, and technical disciplines.",
    },
    {
      id: 3,
      question: "How long does the visa process take?",
      content:
        "Processing timelines vary but are streamlined when documentation is properly structured.",
    }
  ];

  const [activeItem, setActiveItem] = useState(null);

  const handleToggle = ({item}) => {
    setActiveItem(prev => prev === item.id ? null : item.id);
  };

  return (
    <>
        <section id="faqs" className="py-12 md:py-24 ">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <h2 className="text-3xl md:text-5xl tracking-wider uppercase mb-3">Frequently Asked Questioins</h2>
                <p className="text-sm md:text-xl mb-4">Do you have any <strong className="text-[#F59E0B]">Questions</strong> ? We Have <strong className="text-[#F59E0B]">Answers</strong>.</p>
                <div className="w-16 h-1 bg-[#f59e0b] mb-6 rounded-full" />
                <div className="flex flex-col items-center justify-center">
                    {faqList.map(item => {
                        const activeId = item.id === activeItem;
                        return (
                            <div onClick={() => handleToggle({item})} key={item.id} className={`mt-4 shadow-sm flex flex-col rounded-xl border-t-8 md:border-l-8 md:border-t-0 cursor-pointer ${ activeId ? "border-[#F59E0B]" :"border-[#0F172A]"}  w-full md:w-220`}>
                                <div className="flex items-center justify-between px-6 py-6">
                                    <span className={`${activeId && "text-[#F59E0B]"} md:text-xl`}>{item.question}</span>
                                    <button className={`${ activeId && "rotate-45" } transition-transform duration-300 ease-in-out cursor-pointer`}><img src={ButtonImg} alt="View Details" className="h-6 w-6 object-contain" /></button>
                                </div>
                                <div className={`${activeId ? "max-h-40 opactiy-100 px-6 pb-6 " : "h-0 opacity-0"} `}>
                                    <p>{item.content}</p>
                                </div>
                            </div>
                        );
                    })}

                </div>
            </div>
             
        </section>
    </>
  );
};

export default FaqsSection;
