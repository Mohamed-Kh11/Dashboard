'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useMemo } from 'react';

export default function Footer() {
  const t = useTranslations('HomePage'); // Make sure you have messages/Footer.json
  const locale = useLocale();

  const dir = useMemo(() => (locale === 'ar' ? 'rtl' : 'ltr'), [locale]);

  return (
    <footer
      dir={dir}
      className={`w-full flex justify-center mt-14 bg-emerald-50 border-t border-emerald-200 px-6 py-3 ${locale === 'en' ? "font-[Poppins]" : "font-[Cairo]"} text-emerald-800`}
    >
      <div
        className={`max-w-6xl flex justify-center gap-4 items-center ${
          dir === 'rtl' ? 'text-right' : 'text-left'
        }`}
      >
        <div className="flex flex-col justify-center items-center">
          <h2 className="text-lg font-semibold">{t('Owner')}</h2>
          <p className="text-sm text-emerald-600">
            &copy; {new Date().getFullYear()} {t('rights')}
          </p>
        </div>
      </div>
    </footer>
  );
}
