'use client';

import { useEffect, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import {
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaIdCard,
  FaVenusMars, FaUserFriends, FaCheckCircle, FaClock,
  FaBookOpen, FaStar, FaUserCircle, FaCalendarAlt, FaGraduationCap
} from 'react-icons/fa';

export default function Overview() {
  const [student, setStudent] = useState(null);
  const t = useTranslations('Overview');
  const locale = useLocale();

  useEffect(() => {
    fetch('/data/student.json')
      .then(res => res.json())
      .then(data => setStudent(data))
      .catch(err => console.error('Failed to fetch student data:', err));
  }, []);

  if (!student) {
    return (
      <div className="flex items-center justify-center w-full h-[100svh] bg-gray-50 text-gray-500 text-sm">
        {t('loading')}
      </div>
    );
  }

  const {
    name, birthDate, grade, yearOfEnrollment, email, phone,
    address, nationalId, gender, guardianName, guardianPhone,
    enrollmentStatus, currentTerm, program, gpa
  } = student;

  return (
    <div
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      className={`w-full md:max-h-[90svh] p-6 md:p-[22px] bg-white rounded-xl shadow-xl flex flex-col lg:flex-row gap-6 overflow-y-auto ${locale === 'en' ? 'font-[Poppins]' : 'font-[Cairo]'}`}
    >
      {/* Left Column: Main Profile Info */}
      <div className="lg:w-1/3 flex flex-col items-center text-center p-6 greenGradient text-white rounded-xl shadow-lg">
        <FaUserCircle className="text-8xl mb-4" />
        <h1 className="text-3xl font-bold mb-1">{name}</h1>
        <div className="bg-emerald-500 w-full rounded-md p-4 mt-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="font-semibold">{t('grade')}:</span>
            <span className="text-lg font-bold">{grade}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-semibold">{t('gpa')}:</span>
            <span className="text-lg font-bold flex items-center gap-1">
              <FaStar className="text-yellow-400" /> {gpa}
            </span>
          </div>
        </div>
      </div>

      {/* Right Column: Detailed Information */}
      <div className="lg:w-2/3 flex flex-col gap-4 ">
        {/* Contact Information Card */}
        <Card title={t('contactInfo')}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-y-hidden ">
            <DetailItem icon={<FaEnvelope />} label={t('email')} value={email} />
            <DetailItem icon={<FaPhone />} label={t('phone')} value={phone} />
            <DetailItem icon={<FaMapMarkerAlt />} label={t('address')} value={address} />
            <DetailItem icon={<FaIdCard />} label={t('nationalId')} value={nationalId} />
          </div>
        </Card>

        {/* Academic Information Card */}
        <Card title={t('academicInfo')}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-y-hidden">
            <DetailItem icon={<FaGraduationCap />} label={t('program')} value={t(program)} />
            <DetailItem icon={<FaCalendarAlt />} label={t('yearOfEnrollment')} value={yearOfEnrollment} />
            <DetailItem icon={<FaClock />} label={t('currentTerm')} value={currentTerm} />
            <DetailItem icon={<FaCheckCircle />} label={t('enrollmentStatus')} value={t(enrollmentStatus)} />
          </div>
        </Card>

        {/* Personal & Guardian Information Card */}
        <Card title={t('personalInfo')}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-y-hidden">
            <DetailItem icon={<FaCalendarAlt />} label={t('birthDate')} value={birthDate} />
            <DetailItem icon={<FaVenusMars />} label={t('gender')} value={t(gender)} />
            <div className="col-span-full h-px bg-gray-200 my-2" />
            <DetailItem icon={<FaUserFriends />} label={t('guardianName')} value={t(guardianName)} />
            <DetailItem icon={<FaPhone />} label={t('guardianPhone')} value={guardianPhone} />
          </div>
        </Card>
      </div>
    </div>
  );
}

// Reusable component for the information cards
function Card({ title, children }) {
  return (
    <div className="bg-emerald-50 rounded-xl shadow-sm p-4">
      <h2 className="text-lg font-bold text-emerald-700 mb-4">{title}</h2>
      {children}
    </div>
  );
}

// Reusable component for each detail item
function DetailItem({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="text-emerald-700 text-base mt-1 shrink-0">{icon}</div>
      <div className="flex flex-col">
        <span className="text-xs text-gray-500 font-semibold">{label}</span>
        <span className="text-base text-gray-800 font-medium">{value}</span>
      </div>
    </div>
  );
}