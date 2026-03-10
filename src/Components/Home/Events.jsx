import useEmblaCarousel from "embla-carousel-react";
import React from "react";
import FairImg1 from "../../../public/Images/Educational-fair/img1.jpg";
import FairImg2 from "../../../public/Images/Educational-fair/img2.jpg";
import FairImg3 from "../../../public/Images/Educational-fair/img3.jpg";
import FairImg4 from "../../../public/Images/Educational-fair/img4.jpg";
import CalendarImg from "../../../public/Icons/calendar.png";
import TimeImg from "../../../public/Icons/clock.png";
import VenueImg from "../../../public/Icons/location.png";
import EntryImg from "../../../public/Icons/tickets.png";
import RightImg from "../../../public/Icons/right-arrow.png";
import LeftImg from "../../../public/Icons/arrow.png";

const Events = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
  });
  const goPrev = () => emblaApi?.scrollPrev();
  const goNext = () => emblaApi?.scrollNext();

  const EventList = [
    { id: 1, img: FairImg1, desc: "Event Poster 2026" },
    { id: 2, img: FairImg2, desc: "Event Poster 2026" },
    { id: 3, img: FairImg3, desc: "Event Poster 2026" },
    { id: 4, img: FairImg4, desc: "Event Poster 2026" },
  ];

  return (
    <section id="events" className="px-6 md:px-12 border-b border-[#0F172A]">
      <div className="max-w-7xl mx-auto py-12 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16">
          <div className="flex flex-col gap-6">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex">
                {EventList.map((item) => (
                  <div key={item.id} className="flex-[0_0_100%] min-w-0">
                    <img
                      src={item.img}
                      alt={item.desc}
                      className="max-h-100 md:max-h-150 w-full object-cover rounded-3xl shadow-sm"
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-center gap-6">
                <button onClick={goPrev} className="cursor-pointer h-12 w-12 flex items-center justify-center ronded-md bg-[#1e40af] rounded-sm"><img src={LeftImg} alt="Scroll Previous" className="h-5 w-5 object-content invert" /></button>
                <button onClick={goNext} className="cursor-pointer h-12 w-12 flex items-center justify-center ronded-md bg-[#1e40af] rounded-sm"><img src={RightImg} alt="Scroll Next" className="h-5 w-5 object-content invert" /></button>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-[#0F172A] text-sm md:text-base font-semibold uppercase tracking-widest mb-2">
              Event Details
            </span>
            <h2 className="text-[#0F172A] tracking-wide leading-tight md:leading-snug text-3xl sm:text-4xl md:text-5xl uppercase mb-4">
              RUSSIA INTERNATIONAL{" "}
              <strong className="text-[#f59e0b]"> EDUCATION FAIR 2026 </strong>
            </h2>
            <div className="w-16 h-1 bg-[#f59e0b] mb-6 rounded-full" />
            <p className="text-justify leading-7 mb-6">
              A structured academic engagement platform connecting authorized
              Russian university delegates with Nepalese students. The event
              facilitates direct interaction, eligibility assessments,
              scholarship discussions, and transparent admission pathways.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-[#f8fafc] border border-[#E2E8F0] shadow-sm rounded-xl p-6 flex md:items-center md:justify-center gap-6">
                <img
                  src={CalendarImg}
                  alt="Calendar"
                  className="h-10 w-10 object-contain"
                />
                <div>
                  <h2 className="text-[#f59e0b] text-xl mb-1">Date</h2>
                  <p>Tuesday, March 10, 2026</p>
                </div>
              </div>
              <div className="bg-[#f8fafc] border border-[#E2E8F0] shadow-sm rounded-xl p-6 flex md:items-center md:justify-center gap-6">
                <img
                  src={TimeImg}
                  alt="Clock"
                  className="h-10 w-10 object-contain"
                />
                <div>
                  <h2 className="text-[#f59e0b] text-xl mb-1">Time</h2>
                  <p>10:00 AM — 5:00 PM </p>
                </div>
              </div>
              <div className="bg-[#f8fafc] border border-[#E2E8F0] shadow-sm rounded-xl p-6 flex md:items-center md:justify-center gap-6">
                <img
                  src={VenueImg}
                  alt="Venue"
                  className="h-10 w-10 object-contain"
                />
                <div>
                  <h2 className="text-[#f59e0b] text-xl mb-1">Location</h2>
                  <p>Pokhara Metropolitan Hall, Lakeside</p>
                </div>
              </div>
              <div className="bg-[#f8fafc] border border-[#E2E8F0] shadow-sm rounded-xl p-6 flex md:items-center md:justify-center gap-6">
                <img
                  src={EntryImg}
                  alt="Tickets"
                  className="h-10 w-10 object-contain"
                />
                <div>
                  <h2 className="text-[#f59e0b] text-xl mb-1">Entry</h2>
                  <p>Free - Regsitration required</p>
                </div>
              </div>
            </div>
            <div className="flex gap-6">
              <button className="bg-[#1e40af] flex items-center justify-center w-36 h-12 cursor-pointer transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 text-white">
                Register Now
              </button>
              <button className="bg-[#f59e0b] flex items-center justify-center w-36 h-12 cursor-pointer transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;
