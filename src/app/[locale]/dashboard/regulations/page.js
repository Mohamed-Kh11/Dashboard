'use client';

import { useLocale, useTranslations } from 'next-intl';

const RegulationsPage = () => {
  const t = useTranslations('Regulations');
  const locale = useLocale();
  const isArabic = locale === 'ar';

  const sections = [
    'programDuration',
    'studyLoad',
    'grading',
    'attendance',
    'assessment',
    'passing',
    'probation',
    'summer',
    'graduation',
    'withdrawal',
    'integrity',
    'transfer'
  ];

  return (
    <div
      dir={isArabic ? 'rtl' : 'ltr'}
      className={`max-h-[86svh] overflow-y-auto px-3 md:px-4 py-2 ${
        locale === 'en' ? 'font-[Poppins]' : 'font-[Cairo]'
      }`}
    >
      <h1 className="text-2xl font-bold text-emerald-700 mb-6 ">
        {t('title')}
      </h1>

      <div className="space-y-6">
        {sections.map((key, index) => (
          <section
            key={key}
            className="flex flex-col md:flex-row items-start bg-white rounded-xl shadow-md overflow-hidden transition hover:shadow-xl"
          >
            {/* Left vertical accent */}
            <div className="w-full md:w-2 bg-emerald-600 h-full md:h-auto" />

            {/* Main content */}
            <div className="p-5 flex-1">
              {/* Number badge */}
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 font-semibold text-sm">
                  {index + 1}
                </span>
                <h2 className="text-lg md:text-xl font-semibold text-emerald-600">
                  {t(`${key}.title`)}
                </h2>
              </div>

              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                {t(`${key}.description`)}
              </p>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default RegulationsPage;
