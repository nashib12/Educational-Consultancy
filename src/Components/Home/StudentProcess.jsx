import React from "react";
import ProcessImg from '../../../public/Icons/lightbulb.png'
import FlowImg from '../../../public/Icons/process.png'

const StudentProcess = () => {
  return (
    <section
      id="studentProcess"
      className="border-b border-[#0F172A] py-12 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="relative">
          <div className="flex flex-col sticky top-38">
          <span className="text-[#0F172A] text-sm md:text-base font-semibold uppercase tracking-widest mb-2">
            Abroad study Procedure
          </span>
          <h2 className="text-[#0F172A] tracking-wide leading-tight md:leading-snug text-3xl sm:text-4xl md:text-5xl uppercase mb-4">
            Student
            <strong className="text-[#f59e0b]"> Process </strong> Flow
          </h2>
          <div className="w-16 h-1 bg-[#f59e0b] rounded-full" />
        </div>
        </div>
       <div className="flex flex-col gap-6 ">
          <div className="flex justify-end">
              <div className="flex items-center justify-start gap-6 bg-[#36B7C4] p-4 md:p-6 rounded-l-full w-80 md:w-100 ">
                <div className="rounded-full flex items-center justify-center bg-[#f8fafc] h-12 w-12 md:h-16 md:w-20">
                  <h2 className="text-4xl md:text-5xl font-bold">1</h2>
                </div>
                <p className=" text-lg md:text-xl font-semibold ">Academic Consultation & Assessment</p>
              </div>
          </div>
          <div className="flex justify-start">
              <div className="flex items-center justify-end gap-6 bg-[#50BD9F] p-4 md:p-6 rounded-r-full w-80 md:w-100 ">
                <p className=" text-lg md:text-xl font-semibold ">University Shortlisting</p>
                <div className="rounded-full flex items-center justify-center bg-[#f8fafc] h-12 w-12 md:h-16 md:w-16">
                  <h2 className="text-4xl md:text-5xl font-bold">2</h2>
                </div>
              </div>
          </div>
          <div className="flex justify-end">
              <div className="flex items-center justify-start gap-6 bg-[#9BCB76] p-4 md:p-6 rounded-l-full w-80 md:w-100 ">
                <div className="rounded-full flex items-center justify-center bg-[#f8fafc] h-12 w-12 md:h-16 md:w-20">
                  <h2 className="text-4xl md:text-5xl font-bold">3</h2>
                </div>
                <p className=" text-lg md:text-xl font-semibold ">Admission Processing & Offer Confirmation</p>
              </div>
          </div>
          <div className="flex justify-start">
              <div className="flex items-center justify-end gap-6 bg-[#F8E582] p-4 md:p-6 rounded-r-full w-80 md:w-100 ">
                <p className="text-lg md:text-xl font-semibold ">Documentation Structuring</p>
                <div className="rounded-full flex items-center justify-center bg-[#f8fafc] h-12 w-12 md:h-16 md:w-16">
                  <h2 className="text-4xl md:text-5xl font-bold">4</h2>
                </div>
              </div>
          </div>
          <div className="flex justify-end">
              <div className="flex items-center justify-start gap-6 bg-[#DF9470] p-4 md:p-6 rounded-l-full w-80 md:w-100 ">
                <div className="rounded-full flex items-center justify-center bg-[#f8fafc] h-12 w-12 md:h-16 md:w-20">
                  <h2 className="text-4xl md:text-5xl font-bold">5</h2>
                </div>
                <p className=" text-lg md:text-xl font-semibold ">Visa Application & Approval</p>
              </div>
          </div>
          <div className="flex justify-start">
              <div className="flex items-center justify-end gap-6 bg-[#DB7878] p-4 md:p-6 rounded-r-full w-80 md:w-100 ">
                <p className="text-lg md:text-xl font-semibold ">Pre-Departure Orientation</p>
                <div className="rounded-full flex items-center justify-center bg-[#f8fafc] h-12 w-12 md:h-16 md:w-16">
                  <h2 className="text-4xl md:text-5xl font-bold">6</h2>
                </div>
              </div>
          </div>
       </div>
      </div>
    </section>
  );
};

export default StudentProcess;
