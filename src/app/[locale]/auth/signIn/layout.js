import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import getMessages from '@/i18n/request';
import { routing } from '@/i18n/routing';

import 'src/app/[locale]/globals.css';

export const metadata = {
  title: 'Sign In | Mechatronics',
  description: 'Student login page',
};

export default async function AuthLayout({ children, params }) {
  const { locale } = params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const { messages } = await getMessages({ requestLocale: locale });

  return (
    <html lang={locale}>
      <body
        className={`min-h-screen flex items-center justify-center bg-gray-100  ${
          locale === 'en' ? 'font-[Poppins]' : 'font-[Cairo]'
        }`}
        dir={locale === 'ar' ? 'rtl' : 'ltr'}
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
