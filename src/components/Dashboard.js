import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCourse } from '../contexts/CourseContext';
import './Dashboard.css';

const Dashboard = () => {
  const { currentUser } = useAuth();
  const { courses, enrolledCourses } = useCourse();

  const enrolledCoursesData = enrolledCourses.map(enrollment => {
    const course = courses.find(c => c.id === enrollment.courseId);
    return { ...enrollment, course };
  }).filter(item => item.course);

  const totalCourses = courses.length;
  const enrolledCount = enrolledCourses.length;
  const completedCount = enrolledCoursesData.filter(item => item.progress === 100).length;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome back, {currentUser.name}!</h1>
        <p>Here's your learning progress overview</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Enrolled</h3>
          <p className="stat-number">{enrolledCount}</p>
        </div>
        <div className="stat-card">
          <h3>Completed</h3>
          <p className="stat-number">{completedCount}</p>
        </div>
        <div className="stat-card">
          <h3>Progress</h3>
          <p className="stat-number">
            {enrolledCount > 0 ? Math.round((completedCount / enrolledCount) * 100) : 0}%
          </p>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="section">
          <div className="section-header">
            <h2>My Enrolled Courses</h2>
            <Link to="/courses" className="view-all-btn">View All</Link>
          </div>
          
          {enrolledCoursesData.length === 0 ? (
            <div className="empty-state">
              <p>You haven't enrolled in any courses yet.</p>
              <Link to="/courses" className="btn-primary">Browse Courses</Link>
            </div>
          ) : (
            <div className="courses-grid">
              {enrolledCoursesData.slice(0, 4).map((enrollment) => (
                <div key={enrollment.courseId} className="course-card">
                  <div className="course-card-header">
                    <h3>{enrollment.course.title}</h3>
                    <span className="progress-badge">{enrollment.progress}%</span>
                  </div>
                  <p className="course-description">{enrollment.course.description}</p>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${enrollment.progress}%` }}
                    ></div>
                  </div>
                  <Link to={`/courses/${enrollment.courseId}`} className="btn-secondary">
                    Continue Learning
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="section">
          <div className="section-header">
            <h2>Recent Courses</h2>
            <Link to="/courses" className="view-all-btn">View All</Link>
          </div>
          
          {courses.length === 0 ? (
            <div className="empty-state">
              <p>No courses available yet.</p>
              {currentUser.role === 'author' && (
                <Link to="/add-course" className="btn-primary">Add Course</Link>
              )}
            </div>
          ) : (
            <div className="courses-grid">
              {courses.slice(0, 4).map((course) => (
                <div key={course.id} className="course-card">
                  <div className="course-card-header">
                    <h3>{course.title}</h3>
                    <span className="category-badge">{course.category}</span>
                  </div>
                  <p className="course-description">{course.description}</p>
                  <div className="course-meta">
                    <span>Duration: {course.duration}</span>
                    <span>Level: {course.level}</span>
                  </div>
                  <Link to={`/courses/${course.id}`} className="btn-secondary">
                    View Details
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 