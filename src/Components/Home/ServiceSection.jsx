import React, { useCallback, useEffect, useState } from "react";
import ServiceImg1 from "../../../public/Icons/abroad-study.png";
import ServiceImg2 from "../../../public/Icons/test.png";
import ServiceImg3 from "../../../public/Icons/discussion.png";
import ServiceImg4 from "../../../public/Icons/research.png";
import RightArrowImg from "../../../public/Icons/right-arrow.png";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const ServiceSection = () => {
  const autoplayPlugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false }),
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center" },
    [autoplayPlugin.current],
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState([]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  const onInit = useCallback(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onInit();
    onSelect();
    emblaApi.on("init", onInit);
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onInit);

    return () => {
      emblaApi.off("init", onInit);
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onInit);
    };
  }, [emblaApi, onInit, onSelect]);

  const scrollTo = useCallback(
    (index) => {
      if (!emblaApi) return;
      emblaApi.scrollTo(index);
    },
    [emblaApi],
  );

  const serviceList = [
    {
      id: 0,
      img: ServiceImg1,
      title: "Career Counselling & University Selection",
      content:
        "Personalized academic advisory based on academic profile, budget planning, and career goals.",
    },
    {
      id: 1,
      img: ServiceImg2,
      title: "Admission Processing",
      content:
        "Document verification, university application submission, offer letter coordination, and admission confirmation.",
    },
    {
      id: 2,
      img: ServiceImg3,
      title: "Visa Documentation & Guidance",
      content:
        "Comprehensive visa application assistance, checklist preparation, and interview readiness.",
    },
    {
      id: 3,
      img: ServiceImg4,
      title: "Scholarship & Financial Advisory",
      content:
        "Guidance on tuition structures, scholarship opportunities, and bank-compliant documentation.",
    },
    {
      id: 4,
      img: ServiceImg4,
      title: "Pre-Departure Support",
      content:
        "Orientation covering travel, accommodation, compliance, and post-arrival protocols.",
    },
  ];

  return (
    <>
      <section
        id="service-section"
        className="px-6 md:px-12 border-b border-[#0F172A]"
      >
        <div className="max-w-7xl mx-auto py-12 md:py-24">
          <h2 className="text-[#0F172A] text-3xl md:text-5xl tracking-wide uppercase mb-4">
            Our Services
          </h2>
          <div className="w-16 h-1 bg-[#f59e0b] mb-6 rounded-full" />

          <div className="overflow-hidden mt-8 w-full" ref={emblaRef}>
            <div className="flex ">
              {serviceList.map((item) => {
                const isActive = item.id === selectedIndex;
                return (
                  <div
                    key={item.id}
                    className="min-w-0 flex-[0_0_100%] md:flex-[0_0_32%] bg-[#F8FAFC] mx-6 border-4 border-[#F8FAFC] rounded-xl shadow-sm"
                  >
                    <div
                      className={`overflow-hidden transition-all duration-700 ease-out will-change-transform ${
                        isActive ? "scale-105" : "scale-90 opacity-50"
                      }`}
                    >
                      <div className="flex flex-col items-center justify-center px-4 py-6">
                        <div className="bg-[#F59E0B] rounded-full h-24 w-24 flex items-center justify-center">
                          <img
                            src={item.img}
                            alt={item.title}
                            className="h-16 w-16 object-contain invert"
                          />
                        </div>
                        <h3 className="text-xl mt-4 text-center">
                          {item.title}
                        </h3>
                        <p className="text-center mt-3">{item.content}</p>
                        <button className="mt-6 bg-[#1E40AF] w-36 h-12 flex items-center justify-center text-white cursor-pointer gap-2 transition-all duration-300 ease-in hover:-translate-y-0.5 active:translate-y-0">
                          Learn More{" "}
                          <img
                            src={RightArrowImg}
                            alt="Read More Button"
                            className="h-4 w-4 object-contain invert"
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="flex gap-2 mt-6">
              {scrollSnaps.map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollTo(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    index === selectedIndex
                      ? "bg-[#1E40AF] w-6"
                      : "bg-[#CBD5E1] w-2.5"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceSection;
