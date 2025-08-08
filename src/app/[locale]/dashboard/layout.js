import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import getMessages from "@/i18n/request";

import "src/app/[locale]/globals.css";
import SidePanel from "../components/panel";
import NavBar from "../components/nav";
import Footer from "../components/footer";

export const metadata = {
  title: "Mechatronics",
  description: "Mechatronics department student dashboard",
};

export default async function LocaleLayout({ children, params: rawParams }) {
  const params = await rawParams;
  const { locale } = params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const { messages } = await getMessages({ requestLocale: locale });

  return (
<html lang={locale} >
  <body className={`p-3 md:p-5 ${locale === 'en' ? "font-[Poppins]" : "font-[Cairo]"}`}>
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className={`flex ${locale === "ar" ? "flex-row-reverse" : "flex-row"}`}>
        <SidePanel />
        <div className="flex flex-col flex-1">
          <NavBar />
          <main className="flex-1">{children}</main>
        </div>
      </div>
      <Footer />
    </NextIntlClientProvider>
  </body>
</html>

  );
}
