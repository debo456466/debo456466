
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 bg-white shadow-md z-50">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center p-4">
        <div className="text-2xl font-display text-brand-primary mb-4 md:mb-0">
          Smart Seeds Edu Farm
        </div>
        <nav className="flex items-center space-x-4 md:space-x-6">
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSfO6Lv4DNFWpiRcfJv9dFPPH_7J2MJXqw7luXI2nH-7wsw_Gg/viewform?pli=1"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-secondary hover:bg-orange-500 text-white font-bold py-2 px-4 md:px-6 rounded-full shadow-lg transition-transform transform hover:scale-105 text-sm md:text-base whitespace-nowrap"
          >
            Admission Enquiry
          </a>

          {/* Associated Partners Dropdown */}
          <div className="relative group z-50">
            <button className="flex items-center text-brand-dark font-semibold hover:text-brand-primary transition-colors focus:outline-none whitespace-nowrap">
              Associated Partners
              <svg 
                className="w-4 h-4 ml-1 transform group-hover:rotate-180 transition-transform duration-200" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-right border border-gray-100">
              <a 
                href="https://www.wowkids.in" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-brand-light hover:text-brand-primary hover:pl-5 transition-all"
              >
                WOWKIDS
              </a>
              <a 
                href="https://www.susomaias.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-brand-light hover:text-brand-primary hover:pl-5 transition-all"
              >
                SUSOMA
              </a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
