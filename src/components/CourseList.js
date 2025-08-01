import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCourse } from '../contexts/CourseContext';
import { useAuth } from '../contexts/AuthContext';
import graphqlService from '../services/graphqlService';
import './CourseList.css';

const CourseList = () => {
  const { courses, enrollInCourse, enrolledCourses, deleteCourse } = useCourse();
  const { currentUser } = useAuth();
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const isEnrolled = (courseId) => {
    return enrolledCourses.some(enrollment => enrollment.courseId === courseId);
  };

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || course.category === filter;
    return matchesSearch && matchesFilter;
  });

  const categories = ['all', ...new Set(courses.map(course => course.category))];

  return (
    <div className="course-list">
      <div className="course-list-header">
        <h1>Available Courses</h1>
        <p>Discover and enroll in courses to enhance your skills</p>
      </div>

      <div className="course-filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-buttons">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`filter-btn ${filter === category ? 'active' : ''}`}
            >
              {category === 'all' ? 'All' : category}
            </button>
          ))}
        </div>
      </div>

              {filteredCourses.length === 0 ? (
          <div className="empty-state">
            <p>No courses found matching your criteria.</p>
            {currentUser.role === 'author' && (
              <Link to="/add-course" className="btn-primary">Add Course</Link>
            )}
          </div>
        ) : (
        <div className="courses-grid">
          {filteredCourses.map((course) => (
            <div key={course.id} className="course-card">
              <div className="course-card-header">
                <h3>{course.title}</h3>
                <span className="category-badge">{course.category}</span>
              </div>
              
              <p className="course-description">{course.description}</p>
              
                             <div className="course-meta">
                 <span>Duration: {course.duration}</span>
                 <span>Level: {course.level}</span>
                 {course.source === 'aem' && course.enrollStartDate && course.enrollEndDate && (
                   <span className="enrollment-dates">
                     Enrollment: {new Date(course.enrollStartDate).toLocaleDateString()} - {new Date(course.enrollEndDate).toLocaleDateString()}
                   </span>
                 )}
               </div>

              <div className="course-actions">
                <Link to={`/courses/${course.id}`} className="btn-secondary">
                  View Details
                </Link>
                                 {isEnrolled(course.id) ? (
                   <span className="enrolled-badge">Enrolled</span>
                 ) : (
                   <button
                     onClick={() => {
                       try {
                         enrollInCourse(course.id);
                       } catch (error) {
                         alert(error.message);
                       }
                     }}
                     className="btn-primary"
                     disabled={course.source === 'aem' && course.enrollStartDate && course.enrollEndDate && !graphqlService.isEnrollmentOpen(course)}
                   >
                     {course.source === 'aem' && course.enrollStartDate && course.enrollEndDate && !graphqlService.isEnrollmentOpen(course) 
                       ? 'Enrollment Closed' 
                       : 'Enroll Now'}
                   </button>
                 )}
                {currentUser.role === 'author' && (
                  <div className="author-actions">
                    <button
                      onClick={() => deleteCourse(course.id)}
                      className="btn-danger"
                      title="Delete Course"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseList; 