"use client";

import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";
import pattern from "src/app/images/pattern2.png";


const Welcome = () => {


  const t = useTranslations("HomePage");
  const locale = useLocale();

  const [date, setDate] = useState("");

  useEffect(() => {
    const today = new Date();
    const options = { year: "numeric", month: "long", day: "numeric" };
    const formatted = today.toLocaleDateString("en-US", options);
    setDate(formatted);
  }, []);
  return (
    <div className=" relative flex greenGradient2 w-full h-[200px] rounded-3xl">
      <div className="absolute md:relative flex  md:w-[45%] h-full overflow-hidden ">
        <Image alt="pattern" className="object-cover opacity-10 md:opacity-70  " src={pattern} />
      </div>
      <div className="relative z-20 flex flex-col justify-evenly items-center">
        <div className="flex flex-col ">
          <span className="text-white">{date}</span>
        </div>
        <div dir={locale === 'en' ? 'ltr' : 'rtl'} className="text-center text-white flex flex-col gap-2">
          <h2 className="text-2xl font-semibold">{t("Welcome Back, Mohamed")}</h2>
          <h2>{t("stay connected")}</h2>
        </div>
      </div>
    </div>
  );
}

export default Welcome;