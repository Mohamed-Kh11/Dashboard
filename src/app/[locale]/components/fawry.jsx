import Image from "next/image";
import rules from 'src/app/images/fawry.png'
import Btn from "./button";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";


const Fawry = () => {

  const t = useTranslations("HomePage");
  const locale = useLocale();


  return (
    <Link href={'https://www.fawry.com/ar/fawry-for-consumer-2/digital-bill-payments/'} target="_blank" className="flex items-center justify-center p-2 md:w-1/2 h-[177px]  fawry-Yellow rounded-3xl cursor-pointer">
      <div className="flex flex-col justify-center items-center h-full w-1/2">
        <Image src={rules} alt="rules" className="object-contain h-[45%]" />
        <h2 className="text-white text-2xl font-semibold text-nowrap ">{t('Fees & Payments')}</h2>
      </div>
    </Link>
  );
}

export default Fawry;

