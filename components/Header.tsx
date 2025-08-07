import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-700/50 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <svg className="w-8 h-8 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 3.104l-2.28 2.28-1.42 4.26-4.26 1.42 9.68 9.68 1.42-4.26 4.26-1.42 2.28-2.28-9.68-9.68z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.25 7.75l-2.5 2.5" />
            </svg>
            <span className="text-xl font-bold text-white">Mystudy.org</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;