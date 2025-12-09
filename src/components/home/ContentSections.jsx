// src/components/home/ContentSections.jsx
import React from 'react';
import { Download, Globe, Music, Video, Star } from 'lucide-react'; 

const ContentSections = () => {
    
    // --- SECTION 1: Multiple Sites Supported (Based on Screenshot 355) ---
    const Section1 = (
        <div className="py-12 md:py-20 bg-white">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center max-w-7xl mx-auto px-6 md:px-10">
                
                {/* Left Side: Mobile Mockup */}
                <div className="md:col-span-5 flex justify-center relative">
                    {/* Phone Mockup with Site Icons */}
                    <div className="w-[300px] h-[550px] bg-gray-900 rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.5)] flex items-center justify-center p-2">
                        <div className="w-full h-full bg-white rounded-[2rem] flex flex-col overflow-hidden">
                            {/* Placeholder for App Screenshot (Site Icons and Status) */}
                            <div className="flex-grow bg-gray-100 flex items-center justify-center text-gray-500 text-xs p-2">
                                                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Text Content */}
                <div className="md:col-span-7">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                        Multiple Sites Supported
                    </h2>
                    <p className="text-lg text-gray-600 mb-4">
                        Discover and download videos, songs, and pictures from hundreds of platforms—all inside one app.
                    </p>
                    <p className="text-base text-gray-500">
                        With **Runload Kit**, you don't need to switch between different apps to download your favorite content. 
                        Whether it's a YT video, a Facebook reel, or a trending TikTok, this online video downloader lets 
                        you grab everything straight to your Android device—completely free.
                    </p>
                </div>
            </div>
        </div>
    );

    // --- SECTION 2: Video to MP3 Converter (Based on Screenshot 357) ---
    const Section2 = (
        <div className="py-12 md:py-20 bg-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center max-w-7xl mx-auto px-6 md:px-10">
                
                {/* Left Side: Text Content */}
                <div className="md:col-span-7 md:order-1">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                        Video to MP3 Converter
                    </h2>
                    <p className="text-lg text-gray-600 mb-4">
                        Convert videos into MP3 and build your own song library.
                    </p>
                    <p className="text-base text-gray-500">
                        **Runload Kit** works as a powerful MP3 downloader for music lovers. Download full albums, convert 
                        videos into audio, and save them in high-quality MP3 format. It's your go-to music 
                        downloader app for Android that's fast, smooth, and always free.
                    </p>
                </div>

                {/* Right Side: Mobile Mockup (MP3 Selector) */}
                <div className="md:col-span-5 flex justify-center relative md:order-2">
                     <div className="w-[300px] h-[550px] bg-gray-900 rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.5)] flex items-center justify-center p-2">
                        <div className="w-full h-full bg-white rounded-[2rem] flex flex-col overflow-hidden">
                            <div className="flex-grow bg-gray-100 flex items-center justify-center text-gray-500 text-xs p-2">
                                                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    // --- SECTION 3: Better Download Experience (Based on Screenshot 358) ---
    const Section3 = (
        <div className="py-12 md:py-20 bg-white">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center max-w-7xl mx-auto px-6 md:px-10">
                
                {/* Left Side: Mobile Mockup (HD/8K Selector) */}
                <div className="md:col-span-5 flex justify-center relative">
                    <div className="w-[300px] h-[550px] bg-gray-900 rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.5)] flex items-center justify-center p-2">
                        <div className="w-full h-full bg-white rounded-[2rem] flex flex-col overflow-hidden">
                            <div className="flex-grow bg-gray-100 flex items-center justify-center text-gray-500 text-xs p-2">
                                                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Text Content */}
                <div className="md:col-span-7">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                        Better Download Experience
                    </h2>
                    <p className="text-lg text-gray-600 mb-4">
                        Download high-quality videos, music, and photos—fast and easy.
                    </p>
                    <p className="text-base text-gray-500">
                        Choose your preferred resolution: 720p, 1080p, 2K, 4K, or even 8K. Thanks to the latest 
                        performance upgrades, this HD video downloader now delivers even faster speeds. Update to the 
                        newest version for the best results.
                    </p>
                </div>
            </div>
        </div>
    );


    return (
        <div className="content-sections-wrapper">
            {Section1}
            {Section2}
            {Section3}
        </div>
    );
};

export default ContentSections;