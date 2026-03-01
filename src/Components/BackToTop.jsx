import React from 'react'

const BackToTop = () => {
  return (
 <div>
  <button
    onClick={() => window.scrollTo({ top: 0, left: 0, behavior: "smooth" })}
    className="fixed bottom-8 right-4 md:right-8 flex items-center justify-center w-12 h-12 bg-[#1E40AF] hover:bg-[#1d3fae] text-white rounded-xl shadow-lg transition-colors duration-200 cursor-pointer z-50"
  >
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  </button>
</div>
  )
}

export default BackToTop
