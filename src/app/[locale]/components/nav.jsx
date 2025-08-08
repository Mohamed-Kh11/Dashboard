'use client'

import avatar from "src/app/images/avatar.jpg";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useLocale } from 'next-intl';
import LanguageSwitcher from "./switcher";
import SearchBar from "./SearchBar";
import { IoNotificationsOutline, IoSettingsOutline } from "react-icons/io5";
import { useState } from 'react';
import Notify from "./notifications";



const NavBar = () => {
  const t = useTranslations("HomePage");
  const locale = useLocale();

  return (
    <nav className={`flex md:gap-2 justify-between ${locale == 'en' ? " md:justify-end" : "md:justify-start"} items-center  mb-5 ${locale === 'en' ? 'font-[Poppins]' : 'font-[Cairo]'}`}>
      {/* Left side: Avatar + Welcome */}
      <div className="flex items-center gap-3">
        <div className="relative min-w-10 max-w-10 h-10 rounded-full flex">
          <Image src={avatar} alt="User avatar" className="object-cover w-full rounded-full " />
          {/* <FaUserCircle className="text-5xl text-emerald-500"/> */}
          <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full" />
        </div>
        <div dir={locale === 'en' ? 'ltr' : 'rtl'}>
          <p className="text-emerald-700 text-sm">{t('Welcome')}</p>
          <h1 className="text-emerald-600 font-bold text-sm md:text-base">{t('Mohamed Khaled')}</h1>
        </div>
      </div>

      {/* Right side: Icons + Lang Switch */}
      <div className="flex items-center gap-3 md:gap-4">
        {/* Notification Icon with Styled Dropdown */}
        <Notify/>

        {/* Settings or Profile Dropdown Icon */}
        <IoSettingsOutline size={23} className="text-emerald-600 cursor-pointer" />

        {/* Language Switcher */}
        <LanguageSwitcher />
      </div>
    </nav>

  );
}

export default NavBar;