'use client';

import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'];

export default function Schedules() {
  const [currentCourses, setCurrentCourses] = useState([]);
  const t = useTranslations('CoursesPage');
  const locale = useLocale();

  // 🔁 Translated course names
  const courseNames = {
    'Sensors and Actuators': {
      en: 'Sensors and Actuators',
      ar: 'المستشعرات والمشغلات'
    },
    'Control Systems': {
      en: 'Control Systems',
      ar: 'أنظمة التحكم'
    },
    'Automation and PLCs': {
      en: 'Automation and PLCs',
      ar: 'الأتمتة ووحدات التحكم المبرمجة (PLCs)'
    }
  };

  // 🔒 Fixed weekly lecture schedule
  const lectures = [
    { name: 'Sensors and Actuators', type: 'Lecture', day: 'Sunday', start: 10 },
    { name: 'Sensors and Actuators', type: 'Section', day: 'Tuesday', start: 14 },
    { name: 'Control Systems', type: 'Lecture', day: 'Monday', start: 8 },
    { name: 'Control Systems', type: 'Section', day: 'Wednesday', start: 12 },
    { name: 'Automation and PLCs', type: 'Lecture', day: 'Thursday', start: 10 },
    { name: 'Automation and PLCs', type: 'Section', day: 'Sunday', start: 16 },
  ];

  // 🔒 Fixed June test schedule
  const tests = [
    { name: 'Sensors and Actuators', date: new Date(2025, 5, 4, 10) },
    { name: 'Control Systems', date: new Date(2025, 5, 12, 12) },
    { name: 'Automation and PLCs', date: new Date(2025, 5, 25, 10) },
  ];

  useEffect(() => {
    fetch('/data/courses.json')
      .then(res => res.json())
      .then(data => {
        const current = data.filter(course => course.status === 'current');
        setCurrentCourses(current);
      });
  }, []);
  return (
    <div 
    dir={locale === 'ar' ? 'rtl' : 'ltr'}
    className={`max-h-[90svh] overflow-y-auto p-2 flex flex-col gap-4 ${locale === 'en' ? 'font-[Poppins]' : 'font-[Cairo]'}`}>
      {/* Weekly Schedule */}
      <div className="border border-emerald-400 rounded-xl p-3">
        <h2 className="text-xl font-bold mb-3 text-emerald-700 text-center">
          {t('weeklySchedule') || 'Weekly Lecture Schedule'}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 text-sm">
          {days.map(day => (
            <div key={day} className="flex flex-col gap-2">
              <h3 className="font-semibold text-center text-emerald-600 text-base">{t(day)}</h3>
              {lectures
                .filter(lec => lec.day === day)
                .map((lec, i) => (
                  <div
                    key={i}
                    className="bg-emerald-100 border border-emerald-300 rounded-md p-3 shadow-sm"
                  >
                    <p className="font-medium truncate">
                      {courseNames[lec.name]?.[locale] || lec.name}
                    </p>
                    <p className="text-xs text-gray-700">{lec.type}</p>
                    <p className="text-xs text-gray-500">
                      {`${lec.start}:00 - ${lec.start + 2}:00`}
                    </p>
                  </div>
                ))}
            </div>
          ))}
        </div>
      </div>

      {/* Test Schedule */}
      <div className="border border-yellow-400 rounded-xl p-3">
        <h2 className="text-xl font-bold mb-3 text-yellow-700 text-center">
          {t('testSchedule') || 'Test Schedule (June)'}
        </h2>

        <ul className="space-y-3 text-sm">
          {tests.map((test, i) => (
            <li
              key={i}
              className="bg-yellow-100 border border-yellow-300 rounded-md p-3 shadow-sm"
            >
              <p className="font-medium truncate">
                {courseNames[test.name]?.[locale] || test.name}
              </p>
              <p className="text-xs text-gray-700">
                {test.date.toLocaleDateString(locale, {
                  weekday: 'long',
                  month: 'short',
                  day: 'numeric',
                })}
              </p>
              <p className="text-xs text-gray-500">
                {`${test.date.getHours()}:00 - ${test.date.getHours() + 2}:00`}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
