'use client';
import React, { useState } from 'react';
import Button from '../ui/Button';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-header-1 backdrop-blur-md border border-white/50 shadow-header rounded-[50px] mt-[25px] sm:mt-[37px] lg:mt-[50px] mx-4 sm:mx-8 lg:mx-[210px] px-[10px] sm:px-[15px] lg:px-[20px] py-[10px] sm:py-[15px] lg:py-[20px]">
      <div className="flex justify-between items-center w-full">
        {/* Logo */}
        <div className="flex items-center ml-[10px] sm:ml-[15px] lg:ml-[20px]">
          <img
            src="/images/img_mgk_logo.svg"
            alt="MGK Logo"
            className="w-[101px] h-[17px] sm:w-[151px] sm:h-[25px] lg:w-[202px] lg:h-[34px]"
          />
        </div>

        {/* Hamburger Menu Icon (Mobile only) */}
        <button
          className="block lg:hidden p-2" 
          aria-label="Open menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Navigation Menu */}
        <nav className={`${menuOpen ? 'block' : 'hidden'} lg:flex absolute lg:relative top-full lg:top-auto left-0 lg:left-auto w-full lg:w-auto bg-white lg:bg-transparent shadow-lg lg:shadow-none z-50 lg:z-auto mt-2 lg:mt-0 rounded-lg lg:rounded-none p-4 lg:p-0`}>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 lg:gap-8 w-full lg:w-auto">
            <a
              href="#used-cars"
              className="text-[13px] sm:text-[14px] lg:text-[15px] font-inter font-normal leading-[16px] sm:leading-[17px] lg:leading-[19px] text-left text-global-2 hover:text-global-2 transition-colors"
            >
              Авто с пробегом
            </a>
            <a
              href="#new-cars"
              className="text-[13px] sm:text-[14px] lg:text-[15px] font-inter font-normal leading-[16px] sm:leading-[17px] lg:leading-[19px] text-left text-global-2 hover:text-global-2 transition-colors"
            >
              Новые авто из Китая
            </a>
            <a
              href="#about"
              className="text-[13px] sm:text-[14px] lg:text-[15px] font-inter font-normal leading-[16px] sm:leading-[17px] lg:leading-[19px] text-left text-global-2 hover:text-global-2 transition-colors"
            >
              О нас
            </a>
            <a
              href="#contacts"
              className="text-[13px] sm:text-[14px] lg:text-[15px] font-inter font-normal leading-[16px] sm:leading-[17px] lg:leading-[19px] text-left text-global-2 hover:text-global-2 transition-colors"
            >
              Контакты
            </a>
          </div>
        </nav>

        {/* Contact Button */}
        <div className="hidden lg:block">
          <Button
            variant="primary"
            onClick={() => {}} // Add this line - required onClick prop
            rightImage={{
              src: "/images/img_telegramlogo.svg",
              width: 30,
              height: 30
            }}
            className="text-[13px] sm:text-[14px] lg:text-[15px] font-inter font-normal leading-[16px] sm:leading-[17px] lg:leading-[19px] text-center text-global-3"
          >
            Связаться с нами
          </Button>
        </div>
      </div>

      {/* Mobile Contact Button */}
      <div className={`${menuOpen ? 'block' : 'hidden'} lg:hidden mt-4 pt-4 border-t border-gray-200`}>
        <Button
          variant="primary"
          fullWidth
          onClick={() => {}} // Add this line - required onClick prop
          rightImage={{
            src: "/images/img_telegramlogo.svg",
            width: 30,
            height: 30
          }}
          className="text-[13px] sm:text-[14px] font-inter font-normal text-center text-global-3"
        >
          Связаться с нами
        </Button>
      </div>
    </header>
  );
};

export default Header;
