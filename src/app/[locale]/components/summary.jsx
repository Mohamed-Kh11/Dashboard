"use client";

import { useLocale, useTranslations } from "next-intl";
import { MdSchool, MdEngineering, MdAutoGraph } from "react-icons/md";
import { GiGraduateCap } from "react-icons/gi";
import { FaGraduationCap } from "react-icons/fa";
import { AiOutlineRise } from "react-icons/ai";




const AcademicSummary = () => {
  const t = useTranslations("HomePage");
  const locale = useLocale();

  const gpa = "3.7";
  const lastGpa = "3.4";
  const level = locale === "en" ? "Third Year" : "الفرقة الثالثة";

  return (
    <div className="relative flex greenGradient2 w-full h-[200px] rounded-3xl">
      {/* Background Icon Section */}
      <div className="absolute md:relative flex md:w-[45%] h-full justify-center items-center">
        <FaGraduationCap  className="text-white opacity-10 md:opacity-100 text-[8rem]" />
      </div>

      {/* Text Section */}
      <div className="relative z-20 flex flex-col justify-evenly items-center text-white px-4">
        <div dir={locale === "en" ? "ltr" : "rtl"} className="text-center flex flex-col gap-2">
          <h2 className="text-2xl font-semibold">
            {locale === "en" ? "Academic Overview" : "نظرة عامة على الأداء الدراسي"}
          </h2>

          <div className="flex flex-col gap-1 text-sm sm:text-base mt-1">
            <div className="flex items-center gap-2">
              <MdSchool className="text-lg" />
              <span>{locale === "en" ? `GPA: ${gpa}` : `المعدل التراكمي: ${gpa}`}</span>
            </div>            
            <div className="flex items-center gap-2">
              <MdEngineering className="text-lg" />
              <span>{locale === "en" ? `Last semester average: ${lastGpa}` : `معدل الترم السابق: ${lastGpa}`}</span>
            </div>
            <div className="flex items-center gap-2">
              <GiGraduateCap className="text-lg" />
              <span>{locale === "en" ? `Level: ${level}` : `الفرقة: ${level}`}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AcademicSummary;
