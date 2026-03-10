import React, { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from "embla-carousel-react";
import QuoteImg from '../../../public/Icons/quote.png';
import StudentImg1 from '../../../public/Images/Profiles/student1.jpg'
import StudentImg2 from '../../../public/Images/Profiles/student2.jpg'
import StudentImg3 from '../../../public/Images/Profiles/student3.jpg'
import StudentImg4 from '../../../public/Images/Profiles/student4.jpg'
import StudentImg5 from '../../../public/Images/Profiles/student5.jpg'
import StudentImg6 from '../../../public/Images/Profiles/student6.jpg'
import ArrowLeft from '../../../public/Icons/arrow.png'
import ArrowLRight from '../../../public/Icons/right-arrow.png'

const Testimonial = () => {
    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: true,
        align : "center"
    });

    const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
  }, [emblaApi, onSelect]);

    const goPrev = () => emblaApi?.scrollPrev();
    const goNext = () => emblaApi?.scrollNext();

    const studentList = [
        {id : 1, img : StudentImg1, fName : "Student Name" , cName : "Name of College", msg : "Commodo cupidatat elit est nostrud incididunt est tempor nostrud eiusmod.Fugiat duis nisi aliqua deserunt ad fugiat et magna non labore exercitation."}, 
        {id : 2, img : StudentImg2, fName : "Student Name" , cName : "Name of College", msg : "Commodo cupidatat elit est nostrud incididunt est tempor nostrud eiusmod.Fugiat duis nisi aliqua deserunt ad fugiat et magna non labore exercitation."}, 
        {id : 3, img : StudentImg3, fName : "Student Name" , cName : "Name of College", msg : "Commodo cupidatat elit est nostrud incididunt est tempor nostrud eiusmod.Fugiat duis nisi aliqua deserunt ad fugiat et magna non labore exercitation."}, 
        {id : 4, img : StudentImg4, fName : "Student Name" , cName : "Name of College", msg : "Commodo cupidatat elit est nostrud incididunt est tempor nostrud eiusmod.Fugiat duis nisi aliqua deserunt ad fugiat et magna non labore exercitation."}, 
        {id : 5, img : StudentImg5, fName : "Student Name" , cName : "Name of College", msg : "Commodo cupidatat elit est nostrud incididunt est tempor nostrud eiusmod.Fugiat duis nisi aliqua deserunt ad fugiat et magna non labore exercitation."}, 
        {id : 6, img : StudentImg6, fName : "Student Name" , cName : "Name of College", msg : "Commodo cupidatat elit est nostrud incididunt est tempor nostrud eiusmod.Fugiat duis nisi aliqua deserunt ad fugiat et magna non labore exercitation."}, 
    ];


  return (
    <>
        <section id="testimonials" className='py-6 md:py-12 border-b border-[#0F172A]'>
            <div className='max-w-7xl mx-auto px-6 md:px-12 text-center'>    
                <h2 className='text-3xl md:text-5xl tracking-wider md:leading-16 uppercase'>Our Student Testimonials</h2>
                <p className='text-xl md:text-3xl tracking-wide mt-3'>What student say about <strong className='text-[#F59E0B]'>Oasis</strong>.</p>
                <div className='mt-6 md:mt-12 overflow-hidden' ref={emblaRef}>

                <div  className='flex'>
                    {studentList.map(student => {
                        const isActive = student.id - 1 === selectedIndex;
                   return ( <div key={student.id} className='min-w-0 flex-[0_0_100%] md:flex-[0_0_33.333%] md:px-8  bg-[#F8FAFC] border-4 border-[#F8FAFC] rounded-xl h-120 w-full'>
                        <div className={`overflow-hidden transition-all duration-700 ease-out will-change-transform ${isActive ? "scale-105" : "scale-90 opacity-40"} shadow-md`}>

                        <div className='relative h-full px-4 py-6'>
                            <img src={QuoteImg} alt="Quote" className='h-12 w-12 object-contain absolute top-4 left-4' />
                            <div className='flex flex-col items-center justify-center'>
                                <img src={student.img} alt={student.fName} className='rounded-full h-24 w-24 object-cover' />
                                <h3 className='text-xl'>{student.fName}</h3>
                                <h4 className='text-[#F59E0B] text-lg'>{student.cName}</h4>
                                <p className='text-justify mt-3'>Non laboris velit non elit ut dolor amet ut quis. Laboris voluptate nulla non aute nisi fugiat. Ad quis minim cillum labore ad officia ea exercitation cillum aliquip Lorem aliquip id et. Cupidatat proident fugiat est duis ut exercitation eu exercitation aliqua occaecat id.</p>
                            </div>
                        </div>
                        </div>
                    </div>)
})}
                </div>
                
                </div>
                <div className='flex items-center justify-center gap-6 mt-6 md:mt-12'>
                    <button onClick={goPrev} className='bg-[#1E40AF] h-12 w-24 hover:cursor-pointer transition-transform duration-300 ease-in hover:scale-95 hover:translate-x-1 flex items-center justify-center gap-2 text-white'><img src={ArrowLeft} alt='Arrow right Button' className='h-4 w-4 object-contain invert'/>Prev</button>
                    <button onClick={goNext} className='bg-[#1E40AF] h-12 w-24 hover:cursor-pointer transition-transform duration-300 ease-in hover:scale-95 hover:translate-x-1 flex items-center justify-center gap-2 text-white'>Next<img src={ArrowLRight} alt='Arrow right Button' className='h-4 w-4 object-contain invert'/></button>
                </div>
            </div>
        </section>
    </>
  )
}

export default Testimonial
