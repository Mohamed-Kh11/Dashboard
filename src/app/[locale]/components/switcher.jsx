'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { IoLanguageSharp } from 'react-icons/io5';
import { useState, useEffect, useRef } from 'react';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef();

  const availableLocales = ['en', 'ar'];

  const switchLanguage = (targetLocale) => {
    const segments = pathname.split('/');
    segments[1] = targetLocale;
    const newPath = segments.join('/');
    router.replace(newPath);
    setOpen(false);
  };

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={ref}>
      {/* Trigger button showing current language */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 md:gap-2 px-1 md:px-3 py-2 rounded-xl bg-emerald-500 text-white font-semibold shadow-md cursor-pointer hover:bg-emerald-500 backdrop-blur-md transition duration-300"
      >
        <IoLanguageSharp className="text-lg " />
        <span className="uppercase tracking-wider">{locale}</span>
      </button>

      {/* Dropdown menu */}
      {open && (
        <div className="absolute right-0 mt-2 w-28 rounded-xl border border-emerald-300 bg-white  shadow-xl z-50 animate-fade-in-down">
          <div className="flex flex-col py-1">
            {availableLocales.map((lang) => (
              <button
                key={lang}
                onClick={() => switchLanguage(lang)}
                disabled={lang === locale}
                className={`px-4 py-2 text-sm font-semibold tracking-wide text-left transition-all cursor-pointer ${
                  lang === locale
                    ? 'bg-emerald-500 text-white cursor-default'
                    : 'hover:bg-emerald-100 text-emerald-800'
                }`}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
