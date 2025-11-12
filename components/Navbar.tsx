import React, { useState } from 'react';

interface NavbarProps {
  setPage: (page: string) => void;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ setPage, currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const commonButtonClasses = "px-4 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2";
  const desktopButtonClasses = "hidden md:block";
  const mobileButtonClasses = "block w-full text-left";

  const getButtonClasses = (pageName: string, isMobile: boolean = false) => {
    const base = isMobile ? mobileButtonClasses : desktopButtonClasses;
    if (currentPage === pageName) {
      return `${commonButtonClasses} ${base} bg-green-100 text-green-800`;
    }
    return `${commonButtonClasses} ${base} text-gray-700 hover:bg-green-50 hover:text-green-700`;
  };

  const navItems = ['home', 'predict', 'explore'];

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => setPage('home')}>
             <svg className="h-8 w-8 text-green-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
             </svg>
            <span className="ml-2 text-2xl font-bold text-green-600">AgroVision</span>
          </div>
          <div className="hidden md:flex md:space-x-4">
            {navItems.map(item => (
                <button key={item} onClick={() => setPage(item)} className={getButtonClasses(item)}>
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
            ))}
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 hover:text-green-600 focus:outline-none">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map(item => (
                 <button key={item} onClick={() => { setPage(item); setIsOpen(false); }} className={getButtonClasses(item, true)}>
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
            ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
