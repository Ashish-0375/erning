// src/components/home/HeroSection.jsx
import React from 'react';
import { ShieldCheck, Lock, Heart } from 'lucide-react'; 

const HeroSection = () => {
  return (
    <section className="pt-28 md:pt-16 p-6 md:p-10 bg-white">
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-center max-w-7xl mx-auto">
        
      
        <div className="md:col-span-7">
          
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-4">
            Runload Kit
          </h2>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 leading-snug mb-6">
            Your All-in-One Free HD Video Downloader and MP3 Converter
          </h1>
          
          <p className="text-base md:text-lg text-gray-600 mb-8 max-w-3xl hidden md:flex">
            Download music and videos in MP4 or MP3 format from YT, TikTok, Instagram, Facebook, and 1000+ sites. 
            Runload Kit is your go-to HD video downloader and free music downloader app—safe, smooth, and lightning fast.
          </p>
          
        
          <button className="hidden md:block bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 text-xl rounded-lg shadow-xl transition duration-300 transform hover:scale-[1.02] mb-8">
            Official Download
          </button>
          
          {/* Security Verification Section */}
          <div className="text-gray-500 font-semibold mb-4 text-lg">
            Security Verified
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
            <div className="flex items-center text-green-700">
              <ShieldCheck className="w-5 h-5 mr-1 text-green-500" /> CM Security
            </div>
            <div className="flex items-center text-blue-700">
              <Lock className="w-5 h-5 mr-1 text-blue-500" /> Lookout
            </div>
            <div className="flex items-center text-red-700">
              <Heart className="w-5 h-5 mr-1 text-red-500" /> McAfee
            </div>
          </div>
        </div>

        
        <div className="md:col-span-5 flex justify-center md:justify-end relative">
          
          <div className="absolute right-0 top-0 w-full h-full bg-gradient-to-br from-orange-600/80 to-red-700/80 rounded-full blur-3xl opacity-50 md:opacity-70 z-0 hidden md:block"></div>
          
          {/* Z-10 removed from here to fix overlap issue */}
          <div className="relative p-4"> 
             <div className="w-[300px] h-[550px] bg-gray-900 rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.5)] flex items-center justify-center p-2">
                 <div className="w-full h-full bg-white rounded-[2rem] flex flex-col overflow-hidden">
                     <div className="flex-grow bg-gray-100 flex items-center justify-center text-gray-500 text-xs p-2">
                         



[Image of Runload Kit App Screenshot on Phone]


                     </div>
                 </div>
             </div>
          </div>
          
        </div>
      </div>
      
      {/* ------------------------------------------------------------------- */}
      {/* --- MOVED ELEMENTS: Fixed QR Code and Fixed Mobile Download Button --- */}
      
      {/* 1. FIXED QR CODE CONTAINER (Desktop Only) */}
      <div 
        className="hidden md:block fixed bottom-10 right-10 p-3 bg-white shadow-2xl rounded-lg z-20 border border-gray-100"
      >
          <div className="w-24 h-24 bg-gray-300 flex items-center justify-center text-sm font-semibold text-gray-700">
              QR Code
          </div>
          <p className="text-xs text-gray-600 mt-1 text-center">Runload Kit App</p>
      </div>
      
      {/* 2. FIXED MOBILE DOWNLOAD BUTTON (Mobile Only) */}
      <div className="md:hidden fixed bottom-5 left-0 right-0 z-30 px-4">
          <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 text-xl rounded-lg shadow-2xl transition duration-300 transform hover:scale-[1.01]">
              Official Download
          </button>
      </div>
      {/* ------------------------------------------------------------------- */}
      
    </section>
  );
};

export default HeroSection;