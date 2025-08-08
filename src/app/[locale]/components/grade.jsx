'use client';

import { useEffect, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';

const gradePoints = {
  'A': 4.0,
  'A-': 3.7,
  'B+': 3.3,
  'B': 3.0,
  'B-': 2.7
};

const gradeColors = {
  'A': 'bg-green-100 text-green-800',
  'A-': 'bg-emerald-100 text-emerald-800',
  'B+': 'bg-yellow-100 text-yellow-800',
  'B': 'bg-orange-100 text-orange-800',
  'B-': 'bg-red-100 text-red-800'
};

const Grades = () => {
  const [semesters, setSemesters] = useState([]);
  const [overallGPA, setOverallGPA] = useState(0);
  const t = useTranslations('CoursesPage');
  const locale = useLocale();

  useEffect(() => {
    fetch('/data/courses.json')
      .then((res) => res.json())
      .then((data) => {
        const completedCourses = data.filter((course) => course.status === 'completed');

        const grouped = [];
        let totalPoints = 0;
        let totalCourses = 0;

        for (let i = 0; i < completedCourses.length; i += 3) {
          const semesterCourses = completedCourses.slice(i, i + 3);
          const points = semesterCourses.reduce(
            (sum, c) => sum + (gradePoints[c.grade] || 0),
            0
          );
          const gpa = (points / semesterCourses.length).toFixed(2);

          grouped.push({
            number: Math.floor(i / 3) + 1,
            courses: semesterCourses,
            gpa
          });

          totalPoints += points;
          totalCourses += semesterCourses.length;
        }

        setSemesters(grouped);
        setOverallGPA((totalPoints / totalCourses).toFixed(2));
      });
  }, []);
  return (
    <div
    dir={locale === 'ar' ? 'rtl' : 'ltr'}
    className={`h-[90vh] overflow-auto px-2 py-2  ${locale === 'en' ? 'font-[Poppins]' : 'font-[cairo]'}`}>
      <h2 className="text-2xl font-bold  text-emerald-700 mb-6">
        {t('Grades Overview')}
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {semesters.map((sem) => (
          <div
            key={sem.number}
            className="bg-white rounded-2xl shadow-md border border-gray-100 px-5 py-4 transition hover:shadow-lg"
          >
            <h3 className="text-xl font-semibold text-emerald-700 mb-3">
              {t('Semester')} {sem.number}
            </h3>

            <ul className="space-y-2">
              {sem.courses.map((course) => (
                <li
                  key={course.id}
                  className="flex justify-between items-center border-b border-gray-100 pb-1"
                >
                  <span className="text-gray-800 text-sm truncate w-[70%]">{t(course.title)}</span>
                  <span
                    className={`text-xs px-2 py-[2px] font-bold rounded-md ${
                      gradeColors[course.grade] || 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {course.grade}
                  </span>
                </li>
              ))}
            </ul>

            <div className="text-right text-sm text-gray-600 mt-3">
              {t('Semester GPA')}:{' '}
              <span className="font-semibold text-emerald-600">{sem.gpa}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-right pr-1 text-lg font-bold text-emerald-900">
        {t('Overall GPA')}: <span className="ml-1">{overallGPA}</span>
      </div>
    </div>
  );
};

export default Grades;
