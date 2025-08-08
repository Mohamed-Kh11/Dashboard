'use client';

import Image from 'next/image';
import Link from 'next/link';
import logo from 'src/app/images/robot.png';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';


import { IoHomeOutline } from 'react-icons/io5';
import { LuLayoutDashboard } from 'react-icons/lu';
import { PiExam } from 'react-icons/pi';
import { MdEventAvailable } from 'react-icons/md';
import { TbCalendarTime } from 'react-icons/tb';
import { BiLogOut } from 'react-icons/bi';

export default function SidePanel() {
  const locale = useLocale();
  const t = useTranslations('HomePage');
  const pathname = usePathname(); // ✅ Call this at top level

    const links = [
    { href: `/${locale}/dashboard`, label: t('Home'), icon: <IoHomeOutline className="hidden md:inline  text-lg" /> },
    { href: `/${locale}/dashboard/overview`, label: t('Overview'), icon: <LuLayoutDashboard className="hidden md:inline  text-lg" /> },
    { href: `/${locale}/dashboard/courses`, label: t('Courses'), icon: <MdEventAvailable className="hidden md:inline  text-lg" /> },
    { href: `/${locale}/dashboard/grades`, label: t('Grades'), icon: <PiExam className="hidden md:inline  text-lg" /> },
    { href: `/${locale}/dashboard/schedule`, label: t('Schedules'), icon: <TbCalendarTime className="hidden md:inline  text-lg" /> },
    { href: `/${locale}/auth/signIn`, label: t('Sign Out'), icon: <BiLogOut className="hidden md:inline text-lg" /> }
  ];

  return (
    <div className={`h-[95svh]  w-25 md:w-48 greenGradient text-white ${locale === 'en' ? 'mr-3 md:mr-6' : 'ml-3 md:ml-6'} p-6 flex flex-col md:gap-10 justify-start rounded-3xl shadow-lg`}>
      <Link href={`/${locale}/dashboard/`} className='flex justify-center'>
        <div className="flex justify-center h-25">
          <Image src={logo} className="object-contain" alt="Mechatronics logo" />
        </div>
      </Link>
      <nav className={`flex flex-col gap-6 items-center text-center md:text-nowrap text-sm ${locale === 'en' ? 'font-[Poppins]' : 'font-[cairo]'}`}>
        {links.map(({ href, label, icon }) => {
          const isActive = pathname === href;
          return (
            <Link
            dir={`${locale === 'en' ? "ltr" : "rtl"}`}
              key={href}
              href={href}
              className={`group relative py-2 gap-2 ${locale === 'en' ? "md:pl-6" :"md:pr-6"} w-full flex items-center transition-all duration-300 
              ${isActive
                  ? `text-white font-bold ${locale === 'en' ? "stripe-L" : "stripe-R"}`
                  : 'hover:bg-white hover:text-emerald-700 hover:scale-[1.01] hover:shadow-md'
                }`}
            >
              {icon}
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}