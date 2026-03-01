import React, { useState } from "react";
import ButtonImg from '../../../public/Icons/add.png'

const FaqsSection = () => {
  const faqList = [
    {
      id: 1,
      question:
        "What services does Oasis Educational Consultancy provide for students applying abroad?",
      content:
        "Oasis Educational Consultancy provides complete guidance including career counseling, university selection, application processing, documentation support, SOP and LOR guidance, visa processing assistance, interview preparation, and pre-departure briefings for students applying from Nepal.",
    },
    {
      id: 2,
      question:
        "Which countries can I apply to through Oasis Educational Consultancy?",
      content:
        "Students can apply to popular study destinations such as Australia, Canada, the UK, USA, and other European countries depending on their academic background, budget, and career goals.",
    },
    {
      id: 3,
      question: "What are the basic requirements to study abroad from Nepal?",
      content:
        "Basic requirements generally include academic transcripts, English proficiency test scores (such as IELTS or PTE), a valid passport, statement of purpose (SOP), letters of recommendation (if required), and financial documents to demonstrate proof of funds.",
    },
    {
      id: 4,
      question: "How long does the application and visa process take?",
      content:
        "The overall process can take anywhere from 2 to 6 months depending on the country, intake period, university deadlines, and visa processing time. Early preparation is strongly recommended.",
    },
    {
      id: 5,
      question: "Do I need to take IELTS or other English proficiency tests?",
      content:
        "Most universities require proof of English proficiency such as IELTS, PTE, or TOEFL. However, requirements vary by country and institution. Oasis Educational Consultancy provides guidance on which test is most suitable for you.",
    },
    {
      id: 6,
      question: "How much does it cost to study abroad from Nepal?",
      content:
        "The total cost depends on the country, university, and program. Expenses usually include tuition fees, living costs, visa fees, health insurance, and travel expenses. Oasis Educational Consultancy helps students understand the full financial breakdown before applying.",
    },
    {
      id: 7,
      question: "Does Oasis Educational Consultancy assist with scholarships?",
      content:
        "Yes, Oasis Educational Consultancy guides eligible students in applying for available scholarships and financial aid opportunities based on their academic performance and chosen destination.",
    },
  ];

  const [activeItem, setActiveItem] = useState(null);

  const handleToggle = ({item}) => {
    setActiveItem(prev => prev === item.id ? null : item.id);
  };

  return (
    <>
        <section id="faqs" className="py-6 md:py-12 border-b border-[#0F172A]">
            <div className="md:max-w-7xl mx-auto px-6 md:px-12">
                <h2 className="text-3xl md:text-6xl text-center md:leading-16 tracking-wider uppercase">Frequently Asked Questioins</h2>
                <p className="mt-3 text-center text-lg md:text-2xl">Do you have any <strong className="text-[#F59E0B]">Questions</strong> ? We Have <strong className="text-[#F59E0B]">Answers</strong>.</p>
                <div className="mt-2 md:mt-8 flex flex-col items-center justify-center">
                    {faqList.map(item => {
                        const activeId = item.id === activeItem;
                        return (
                            <div key={item.id} className={`mt-4 shadow-sm flex flex-col rounded-xl border-t-8 md:border-l-8 md:border-t-0 ${ activeId ? "border-[#F59E0B]" :"border-[#0F172A]"}  w-full md:w-200`}>
                                <div className="flex items-center justify-between px-6 py-6">
                                    <span className={`${activeId && "text-[#F59E0B]"} md:text-xl`}>{item.question}</span>
                                    <button onClick={() => handleToggle({item})} className={`${ activeId && "rotate-45" } transition-transform duration-300 ease-in-out cursor-pointer`}><img src={ButtonImg} alt="View Details" className="h-12 w-12 md:h-6 md:w-6 object-contain" /></button>
                                </div>
                                <div className={`px-6 pb-6 transition-all overflow-hidden duration-500 ease-in-out ${activeId ? "max-h-70 md:max-h-40 opactiy-100" : "max-h-0 opacity-0"} `}>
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
