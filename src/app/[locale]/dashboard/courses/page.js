'use client'

import { useTranslations } from "next-intl";
import StudentCourses from "../../components/course";
const Courses = () => {
    const t = useTranslations("CoursesPage");
  return (
    <div>
      <StudentCourses/>
    </div>
  );
};

export default Courses;
