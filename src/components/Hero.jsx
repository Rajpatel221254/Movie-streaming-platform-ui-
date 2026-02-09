import React from "react";

const Hero = () => {
  return (
    <div className="lg:h-[83.9vh] h-[65vh] bg-[#0F0F1F] flex flex-col items-start justify-center px-5 py-2 sm:p-5 md:px-8 gap-5">
      <button className="px-4 py-2 bg-[#48251E] rounded-full text-[#F66602] border border-[#F66602] text-md"><i className="ri-fire-line"></i> Now Trending</button>
      <div className="flex gap-4">
        <h4 className="px-4 py-2 rounded-full bg-[#1C1829] border border-white font-semibold">Drama</h4>
        <h4 className="px-4 py-2 rounded-full bg-[#1C1829] border border-white font-semibold">Fantasy</h4>
      </div>
      <h1 className="text-2xl sm:text-5xl md:text-6xl font-bold">Dimensional Kids on an Adventure</h1>
      <h2 className="text-base sm:text-md md:text-xl font-semibold md:w-[65%]">
        When two curious kids stumble into a hidden portal, they travel across magical dimensions while trying to find their way home...
      </h2>
      <div className="flex gap-4">
        <button className="px-4 py-2 rounded-xl bg-[#AC8DD4] font-bold text-sm hover:scale-105 transition-all duration-75 ease shadow-md shadow-[#AC8DD4]"><i className="ri-play-fill"></i> Watch Now</button>
        <button className="px-4 py-2 rounded-xl border border-white font-bold text-sm hover:scale-105 transition-all duration-75 ease hidden sm:block"><i className="ri-download-2-line "></i> Download</button>
        <button className="px-4 py-2 rounded-xl border border-white font-bold text-sm block sm:hidden hover:scale-105 transition-all duration-75 ease"><i className="ri-download-2-line"></i></button>
        <button className="px-5 py-2 rounded-xl border border-white font-bold text-sm hover:scale-105 transition-all duration-75 ease">...</button>
      </div>
      <div className="flex gap-3 mt-5">
        <div className="border border-white rounded-full w-2 h-2 bg-white"></div>
        <div className="rounded-full w-2 h-2 bg-[#6A7282]"></div>
        <div className="rounded-full w-2 h-2 bg-[#6A7282]"></div>
      </div>
    </div>
  );
};

export default Hero;
