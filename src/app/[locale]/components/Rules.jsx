import Image from "next/image";
import rules from 'src/app/images/rules.png'
import Btn from "./button";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";


const Rules = () => {

  const t = useTranslations("HomePage");
  const locale = useLocale();


  return (
    <Link href={`/${locale}/dashboard//regulations`} className="flex items-center justify-center p-2 md:w-1/2 h-[177px] greenGradient rounded-3xl cursor-pointer">
      <div className="flex flex-col justify-center items-center h-full md:w-1/2">
        <Image src={rules} alt="rules" className="object-contain h-[45%]" />
        <h2 className="text-white text-2xl font-semibold text-nowrap ">{t('Program regulations')}</h2>
      </div>
    </Link>
  );
}

export default Rules;

