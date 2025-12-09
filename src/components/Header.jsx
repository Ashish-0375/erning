// src/components/Header.jsx
import React, { useState } from 'react';
// Link, NavLink, and Icons are required for React Router and Dropdown functionality
import { Link, NavLink } from 'react-router-dom'; 
import { Menu, X, Search, ChevronDown, DollarSign, Gift, TrendingUp } from 'lucide-react'; 

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    
    // Updated navLinks structure with 'path' instead of 'href' and 'dropdownItems'
    const navLinks = [
        { name: 'Home', path: '/', isDropdown: false },
        { 
            name: 'Earning', 
            path: '#', // The main link doesn't navigate
            isDropdown: true, 
            dropdownItems: [
                { name: 'Affiliate Program', path: '/earning/affiliate', icon: TrendingUp },
                { name: 'Referral Bonus', path: '/earning/referral', icon: Gift },
                { name: 'Ad Revenue Share', path: '/earning/ads', icon: DollarSign },
            ]
        },
        // Assuming proper routes for other links
        { name: 'FAQ', path: '/faq', isDropdown: false },
        { name: 'Download', path: '/download', isDropdown: false },
        { name: 'Blog', path: '/blog', isDropdown: false },
    ];
    
    // Function to handle link classes based on active state (for NavLink)
    const getNavLinkClasses = ({ isActive }) => 
        `text-base font-medium transition duration-150 flex items-center 
         ${isActive ? 'text-orange-600' : 'text-gray-600 hover:text-orange-600'}`;

    return (
        <header className="fixed top-0 left-0 w-full z-20 bg-white shadow-md flex flex-col md:flex-row md:justify-between md:items-center py-3 px-4 md:px-10 z-100">
            
            {/* --- TOP ROW (Logo and Menu Icon) / DESKTOP (Logo, Search, Nav in one row) --- */}
            <div className="flex w-full items-center justify-between">
                
                {/* 1. Left Section (Logo) - Changed <a> to Link */}
                <div className="flex items-center text-xl md:text-2xl font-bold">
                    <Link to="/" className="flex items-center">
                        <div className="bg-orange-600 text-white p-1 rounded-md text-lg md:text-xl mr-2 leading-none font-sans font-extrabold">
                            R
                        </div>
                        <span className="text-gray-900">Runload Kit</span>
                    </Link>
                </div>

                {/* 2. Center Section (Search Bar) - Remains the same */}
                <div className="hidden md:flex flex-grow justify-center mx-8">
                    <div className="relative w-full max-w-lg">
                        <input
                            type="text"
                            placeholder="Search videos, files, or links..."
                            className="w-full py-2 pl-4 pr-10 border border-gray-300 rounded-full focus:outline-none focus:ring-1 focus:ring-orange-600 transition duration-150 text-sm"
                        />
                        <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    </div>
                </div>

                {/* 3. Right Section (Nav List + Login/Signup) - Desktop Navigation */}
                <div className="hidden md:flex items-center space-x-7">
                    <nav>
                        <ul className="flex space-x-5">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    {link.isDropdown ? (
                                        // --- DESKTOP DROPDOWN LOGIC ---
                                        <div className="relative group">
                                            <div className="flex items-center cursor-default text-gray-600 hover:text-orange-600 font-medium text-base transition duration-150">
                                                {link.name}
                                                <ChevronDown className="w-4 h-4 ml-1 transition-transform duration-200 group-hover:rotate-180" />
                                            </div>
                                            
                                            {/* Dropdown Menu Content (Hidden by default, shown on hover) */}
                                            <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-56 p-2 bg-white rounded-lg shadow-xl ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition duration-200 ease-in-out origin-top-center z-30">
                                                {link.dropdownItems.map((item) => (
                                                    <Link
                                                        key={item.name}
                                                        to={item.path}
                                                        className="flex items-center px-4 py-2 text-sm text-gray-700 rounded-lg hover:bg-orange-50 hover:text-orange-600 transition duration-150"
                                                    >
                                                        <item.icon className="w-4 h-4 mr-2" />
                                                        {item.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    ) : (
                                        // --- DESKTOP REGULAR LINK (using NavLink) ---
                                        <NavLink to={link.path} className={getNavLinkClasses} end>
                                            {link.name}
                                        </NavLink>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </nav>
                    
                    {/* Desktop Login/Signup Buttons - Updated to use Link */}
                    <Link 
                        to="/login" 
                        className="flex items-center px-4 py-2 text-white bg-orange-600 border border-orange-600 rounded-md hover:bg-orange-700 transition duration-150 font-medium"
                    >
                        Login / Sign Up
                    </Link>
                </div>

                {/* Mobile Menu Icon - Remains the same */}
                <button 
                    className="md:hidden p-2 text-gray-700 hover:text-orange-600"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* --- MOBILE ONLY: Search Bar - Remains the same */}
            <div className="w-full px-0 py-3 border-t border-gray-200 md:hidden">
                <div className="relative w-full">
                    <input
                        type="text"
                        placeholder="Search videos, files, or links..."
                        className="w-full py-2 pl-4 pr-10 border border-gray-300 rounded-full focus:outline-none focus:ring-1 focus:ring-orange-600 transition duration-150 text-sm"
                    />
                    <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                </div>
            </div>
            
            {/* --- Mobile Navigation Menu (with Earning Dropdown Logic) --- */}
            <div className={`md:hidden w-full ${isMenuOpen ? 'block' : 'hidden'} border-t border-gray-200`}>
                <nav className="p-4">
                    <ul className="flex flex-col space-y-2">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                {link.isDropdown ? (
                                    // --- MOBILE DROPDOWN LOGIC (using details for click/tap expand) ---
                                    <details className="group">
                                        <summary className="flex items-center w-full px-3 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-md font-medium cursor-pointer">
                                            {link.name}
                                            <ChevronDown className="w-4 h-4 ml-auto transition-transform duration-300 group-open:rotate-180" />
                                        </summary>
                                        <div className="pt-2 pb-1 space-y-1 pl-4 border-l border-gray-200 ml-4">
                                            {link.dropdownItems.map((item) => (
                                                <Link
                                                    key={item.name}
                                                    to={item.path}
                                                    onClick={() => setIsMenuOpen(false)}
                                                    className="flex items-center px-4 py-2 text-sm text-gray-600 rounded-lg hover:bg-orange-50 hover:text-orange-600 transition duration-150"
                                                >
                                                    <item.icon className="w-4 h-4 mr-2 text-orange-600" />
                                                    {item.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </details>
                                ) : (
                                    // MOBILE REGULAR LINK (using NavLink)
                                    <NavLink 
                                        to={link.path} 
                                        className={({ isActive }) => 
                                            `block px-3 py-2 font-medium rounded-md ${isActive ? 'bg-orange-50 text-orange-600' : 'text-gray-700 hover:bg-orange-50 hover:text-orange-600'}`
                                        }
                                        onClick={() => setIsMenuOpen(false)} 
                                        end
                                    >
                                        {link.name}
                                    </NavLink>
                                )}
                            </li>
                        ))}
                        {/* Mobile Login/Signup Button */}
                        <li className='pt-2'>
                            <Link to="/AuthPage" className="w-full block text-center py-2 text-white bg-orange-600 border border-orange-600 rounded-md hover:bg-orange-700 font-medium">
                                Sign Up
                            </Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;