import React, { useState } from "react";

const WhatsappBtn = () => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="fixed bottom-24 right-4 md:right-8"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className={`absolute right-full top-1/2 -translate-y-1/2 mr-3 transition-all duration-200 ${
          hovered
            ? "opacity-100 translate-x-0"
            : "opacity-0 translate-x-2 pointer-events-none"
        }`}
      >
        <div className="bg-white text-gray-700 text-sm px-4 py-2 rounded-lg shadow-lg whitespace-nowrap">
          Contact us on WhatsApp!
        </div>

        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3 h-3 bg-white rotate-45" />
      </div>

      <a
        href="https://wa.me/1234567890"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-12 h-12 bg-green-500 hover:bg-green-600 text-white rounded-xl shadow-lg transition-colors duration-200"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          viewBox="0 0 32 32"
          fill="white"
        >
          <path d="M16 .5C7.44.5.5 7.44.5 16c0 2.82.74 5.47 2.04 7.77L.5 31.5l8-2.02A15.45 15.45 0 0016 31.5C24.56 31.5 31.5 24.56 31.5 16S24.56.5 16 .5zm0 28.2a13.18 13.18 0 01-6.73-1.84l-.48-.29-4.76 1.2 1.24-4.64-.31-.5A13.2 13.2 0 1116 28.7zm7.24-9.88c-.4-.2-2.34-1.15-2.7-1.28-.36-.13-.62-.2-.88.2s-1.01 1.28-1.24 1.55c-.23.26-.45.29-.85.1a10.76 10.76 0 01-3.17-1.96 11.9 11.9 0 01-2.19-2.73c-.23-.4 0-.61.17-.81.16-.18.36-.45.54-.68.18-.23.24-.4.36-.66.12-.26.06-.49-.03-.68-.1-.2-.88-2.12-1.2-2.9-.32-.77-.64-.66-.88-.67h-.75c-.26 0-.68.1-1.04.49s-1.36 1.33-1.36 3.24 1.4 3.76 1.59 4.02c.2.26 2.74 4.18 6.64 5.86.93.4 1.65.64 2.22.82.93.3 1.78.26 2.45.16.75-.11 2.34-.96 2.67-1.88.33-.92.33-1.71.23-1.88-.1-.16-.36-.26-.75-.46z" />
        </svg>
      </a>
    </div>
  );
};

export default WhatsappBtn;
