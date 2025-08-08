'use client';

import { useEffect, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { FaCheckCircle } from 'react-icons/fa';
import { RiTimeLine } from 'react-icons/ri';
import { MdPending } from 'react-icons/md';

export default function StudentCourses() {
  const [courses, setCourses] = useState([]);
  const t = useTranslations('CoursesPage');
  const locale = useLocale();

useEffect(() => {
  fetch('/data/courses.json')
    .then(res => res.json())
    .then(data => {
      const sorted = [...data].sort((a, b) => {
        const order = { completed: 0, current: 1, remaining: 2 };
        return order[a.status] - order[b.status];
      });
      setCourses(sorted); // Only first 20 after sorting
    })
    .catch(err => console.error('Failed to fetch courses:', err));
}, []);


  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <FaCheckCircle className="text-green-500" />;
      case 'current':
        return <RiTimeLine className="text-blue-500" />;
      case 'remaining':
        return <MdPending className="text-gray-400" />;
      default:
        return null;
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-50 border-green-300 text-green-800';
      case 'current':
        return 'bg-blue-50 border-blue-300 text-blue-800';
      case 'remaining':
        return 'opacity-60 border-gray-200 text-gray-500';
      default:
        return '';
    }
  };

  const legend = [
    { status: 'completed', label: t('completed'), color: 'bg-green-100', icon: <FaCheckCircle className="text-green-500" /> },
    { status: 'current', label: t('current'), color: 'bg-blue-100', icon: <RiTimeLine className="text-blue-500" /> },
    { status: 'remaining', label: t('remaining'), color: 'bg-gray-200', icon: <MdPending className="text-gray-400" /> }
  ];

  return (
    <div
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      className={`p-2 max-h-[90svh] overflow-y-auto ${locale === 'en' ? 'font-[Poppins]' : 'font-[Cairo]'}`}
    >
      <h1 className="text-2xl font-bold mb-4 text-emerald-700">{t('title')}</h1>

      {/* Legend */}
      <div className="flex gap-4 flex-wrap mb-4">
        {legend.map(({ status, label, color, icon }) => (
          <div key={status} className={`flex items-center gap-2 px-3 py-1 rounded-full ${color}`}>
            {icon}
            <span className="text-sm font-medium">{label}</span>
          </div>
        ))}
      </div>

      {/* Courses */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {courses.map(course => (
          <div
            key={course.id}
            className={`flex items-center gap-3 border rounded-lg p-4 shadow-sm transition ${getStatusStyle(course.status)}`}
          >
            {getStatusIcon(course.status)}
            <span className="font-medium">{t(course.title) || course.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
