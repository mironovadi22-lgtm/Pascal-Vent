import React from 'react';
import Logo from '../assets/Logo.png'; 

const HeaderComponent = () => {
  return (
    <header className="flex items-center px-6 py-4 max-w-[1440px] mx-auto z-50">
      
      <img src={Logo} alt="Logo" className="w-36 h-auto" />

      
      <nav className="hidden md:flex ml-auto gap-9 text-[#495E4C] text-lg font-normal">
        <a href="#services">услуги</a>
        <a href="#about">о нас</a>
        <a href="#benefits">польза продукта</a>
        <a href="#equipment">оборудование</a>
        <a href="#steps">этапы работы</a>
        <a href="#reviews">отзывы</a>
      </nav>

      
      <button className="ml-auto md:ml-6 px-6 py-3 rounded-2xl text-2xl font-normal text-white bg-[#5CCD6A] shadow-lg hover:opacity-90 transition-opacity">
        связаться
      </button>
    </header>
  );
};

export default HeaderComponent;
