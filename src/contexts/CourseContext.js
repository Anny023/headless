import React, { createContext, useContext, useState, useEffect } from 'react';
import graphqlService from '../services/graphqlService';

const CourseContext = createContext();

export const useCourse = () => {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error('useCourse must be used within a CourseProvider');
  }
  return context;
};

export const CourseProvider = ({ children }) => {
  const [courses, setCourses] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading] = useState(false);

  useEffect(() => {
    // Load enrolled courses from localStorage
    const savedEnrolled = localStorage.getItem('enrolledCourses');
    
    if (savedEnrolled) {
      setEnrolledCourses(JSON.parse(savedEnrolled));
    }

    // Load courses from AEM GraphQL
    loadCoursesFromAEM();
  }, []);

  const loadCoursesFromAEM = async () => {
    try {
      const fragments = await graphqlService.getCourseFragments();
      const transformedCourses = fragments
        .map(fragment => graphqlService.transformCourseFragment(fragment))
        .filter(course => course !== null);
      
      setCourses(transformedCourses);
    } catch (error) {
      console.error('Failed to load courses from AEM:', error);
      // Fallback to localStorage if AEM is not available
      const savedCourses = localStorage.getItem('courses');
      if (savedCourses) {
        setCourses(JSON.parse(savedCourses));
      }
    }
  };

  const addCourse = (course) => {
    const newCourse = {
      ...course,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      source: 'manual' // Mark as manually added course
    };
    const updatedCourses = [...courses, newCourse];
    setCourses(updatedCourses);
    localStorage.setItem('courses', JSON.stringify(updatedCourses));
  };

  const updateCourse = (id, updatedCourse) => {
    const updatedCourses = courses.map(course =>
      course.id === id ? { ...course, ...updatedCourse } : course
    );
    setCourses(updatedCourses);
    localStorage.setItem('courses', JSON.stringify(updatedCourses));
  };

  const deleteCourse = (id) => {
    const updatedCourses = courses.filter(course => course.id !== id);
    setCourses(updatedCourses);
    localStorage.setItem('courses', JSON.stringify(updatedCourses));
  };

  const enrollInCourse = (courseId) => {
    const course = courses.find(c => c.id === courseId);
    if (course && !enrolledCourses.find(ec => ec.courseId === courseId)) {
      // Check enrollment dates for AEM courses
      if (course.source === 'aem' && course.enrollStartDate && course.enrollEndDate) {
        const isEnrollmentOpen = graphqlService.isEnrollmentOpen(course);
        if (!isEnrollmentOpen) {
          throw new Error('Enrollment is not currently open for this course.');
        }
      }

      const enrollment = {
        courseId,
        enrolledAt: new Date().toISOString(),
        progress: 0
      };
      const updatedEnrolled = [...enrolledCourses, enrollment];
      setEnrolledCourses(updatedEnrolled);
      localStorage.setItem('enrolledCourses', JSON.stringify(updatedEnrolled));
    }
  };

  const updateProgress = (courseId, progress) => {
    const updatedEnrolled = enrolledCourses.map(enrollment =>
      enrollment.courseId === courseId
        ? { ...enrollment, progress }
        : enrollment
    );
    setEnrolledCourses(updatedEnrolled);
    localStorage.setItem('enrolledCourses', JSON.stringify(updatedEnrolled));
  };

  const value = {
    courses,
    enrolledCourses,
    loading,
    addCourse,
    updateCourse,
    deleteCourse,
    enrollInCourse,
    updateProgress
  };

  return (
    <CourseContext.Provider value={value}>
      {children}
    </CourseContext.Provider>
  );
}; 