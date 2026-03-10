import React, { useCallback, useEffect, useRef, useState } from "react";
import RightArrowImg from "../../../public/Icons/right-arrow.png";
import PartnerImg1 from "../../../public/Images/Partners/partner1.png";
import PartnerImg2 from "../../../public/Images/Partners/partner2.png";
import PartnerImg3 from "../../../public/Images/Partners/partner3.png";
import PartnerImg4 from "../../../public/Images/Partners/partner4.png";
import PartnerImg5 from "../../../public/Images/Partners/partner5.png";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const Partner = () => {
  const partnerList = [
    { id: 1, img: PartnerImg1, desc: "University Partner" },
    { id: 2, img: PartnerImg2, desc: "University Partner" },
    { id: 3, img: PartnerImg3, desc: "University Partner" },
    { id: 4, img: PartnerImg4, desc: "University Partner" },
    { id: 5, img: PartnerImg5, desc: "University Partner" },
    { id: 6, img: PartnerImg5, desc: "University Partner" },
    { id: 7, img: PartnerImg4, desc: "University Partner" },
    { id: 8, img: PartnerImg3, desc: "University Partner" },
    { id: 9, img: PartnerImg2, desc: "University Partner" },
    { id: 10, img: PartnerImg1, desc: "University Partner" },
  ];

  const autoplayPlugin = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true }),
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
  return (
    <>
      <section
        id="partners"
        className="py-12 md:py-24 border-b border-[#0F172A] bg-[#F8FAFC]"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="text-3xl md:text-5xl text-[#0F172A] tracking-wider uppercase mb-4">
            Unversity Partnership
          </h2>
          <div className="w-16 h-1 bg-[#f59e0b] mb-6 rounded-full" />
          <p className="mb-6 text-sm md:text-lg leading-7 md:leading-8">
            We offer structured collaboration models for{" "}
            <strong className="text-[#F59E0B]">Russian Universities</strong>{" "}
            seeking long-term engagement within{" "}
            <strong className="text-[#F59E0B]">South Asia</strong>. Our
            framework includes regional outreach, delegate representation,
            targeted student screening, and recruitment coordination support.
          </p>

          <div className="overflow-hidden w-full" ref={emblaRef}>
            <div className="flex">
              {partnerList.map((item) => {
                const isActive = item.id - 1 === selectedIndex;
                return (
                  <div
                    key={item.id}
                    className="min-w-0 flex-[0_0_100%] md:flex-[0_0_33%] mx-4"
                  >
                    <div
                      className={`overflow-hidden transition-all duration-700 ease-out will-change-transform ${
                        isActive ? "scale-105" : "scale-90 opacity-50"
                      }`}
                    >
                      <div className="flex flex-col items-center justify-center px-4 py-6">
                        <img src={item.img} alt={item.desc} />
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

export default Partner;
