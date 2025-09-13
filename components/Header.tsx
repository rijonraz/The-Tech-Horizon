import React from 'react';

// A simple SVG icon for the logo
const Logo: React.FC = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-purple-400">
    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);


const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-800">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="text-2xl font-bold text-white">CoolBlog</span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-gray-300">
          <a href="#" className="hover:text-purple-400 transition-colors duration-300">Home</a>
          <a href="#" className="hover:text-purple-400 transition-colors duration-300">Articles</a>
          <a href="#" className="hover:text-purple-400 transition-colors duration-300">About</a>
          <a href="#" className="hover:text-purple-400 transition-colors duration-300">Contact</a>
        </div>
        <button className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors duration-300 font-semibold">
          Subscribe
        </button>
      </nav>
    </header>
  );
};

export default Header;
