"use client";
import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";

import pattern from "src/app/images/pattern2.png";
import Welcome from "../components/welcome";
import Rules from "../components/Rules";
import Fawry from "../components/fawry";
import AcademicSummary from "../components/summary";

export default function HomePage() {
  const t = useTranslations("HomePage");
  const locale = useLocale();


  return (
    <div className={`${locale == "en" ? "font-[Poppins]" : "font-[Cairo]"}`}>
      <div className="flex flex-col gap-4 justify-center ">
        <Welcome/>
        <article className={`flex flex-col md:flex-row gap-5 ${locale === 'ar' ? "md:flex-row-reverse" :""}`}>
          <Rules/>
          <Fawry/>
        </article>
        <AcademicSummary/>
      </div>
    </div>
  );
}
