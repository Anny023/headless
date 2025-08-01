import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCourse } from '../contexts/CourseContext';
import { useAuth } from '../contexts/AuthContext';
import './CourseDetail.css';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses, enrolledCourses, enrollInCourse, updateProgress, deleteCourse } = useCourse();
  const { currentUser } = useAuth();
  
  const course = courses.find(c => c.id === id);
  const enrollment = enrolledCourses.find(e => e.courseId === id);
  const isEnrolled = !!enrollment;

  const [progress, setProgress] = useState(enrollment?.progress || 0);

  if (!course) {
    return (
      <div className="error-container">
        <h2>Course not found</h2>
        <button onClick={() => navigate('/courses')} className="btn-primary">
          Back to Courses
        </button>
      </div>
    );
  }

  const handleEnroll = () => {
    enrollInCourse(course.id);
  };

  const handleProgressUpdate = () => {
    updateProgress(course.id, progress);
  };

  const handleDeleteCourse = () => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      deleteCourse(course.id);
      navigate('/courses');
    }
  };

  return (
    <div className="course-detail">
      <div className="course-detail-header">
        <button onClick={() => navigate('/courses')} className="back-btn">
          ← Back to Courses
        </button>
        
        <div className="course-header-info">
          <h1>{course.title}</h1>
          <span className="category-badge">{course.category}</span>
        </div>
      </div>

      <div className="course-detail-content">
        <div className="course-main">
          <div className="course-description">
            <h2>Description</h2>
            <p>{course.description}</p>
          </div>

                     <div className="course-meta-grid">
             <div className="meta-item">
               <h3>Duration</h3>
               <p>{course.duration}</p>
             </div>
             <div className="meta-item">
               <h3>Level</h3>
               <p>{course.level}</p>
             </div>
             <div className="meta-item">
               <h3>Category</h3>
               <p>{course.category}</p>
             </div>
             <div className="meta-item">
               <h3>Created</h3>
               <p>{new Date(course.createdAt).toLocaleDateString()}</p>
             </div>
             {course.source === 'aem' && course.enrollStartDate && course.enrollEndDate && (
               <>
                 <div className="meta-item">
                   <h3>Enrollment Start</h3>
                   <p>{new Date(course.enrollStartDate).toLocaleDateString()}</p>
                 </div>
                 <div className="meta-item">
                   <h3>Enrollment End</h3>
                   <p>{new Date(course.enrollEndDate).toLocaleDateString()}</p>
                 </div>
               </>
             )}
           </div>

                     {course.syllabus && (
             <div className="course-syllabus">
               <h2>Syllabus</h2>
               <ul>
                 {course.syllabus.map((item, index) => (
                   <li key={index}>{item}</li>
                 ))}
               </ul>
             </div>
           )}

           {course.source === 'aem' && course.relevantFiles && course.relevantFiles.length > 0 && (
             <div className="course-files">
               <h2>Course Materials</h2>
               <ul>
                 {course.relevantFiles.map((file, index) => (
                   <li key={index}>
                     <a href={file.url} target="_blank" rel="noopener noreferrer">
                       {file.title || file.description || `File ${index + 1}`}
                     </a>
                   </li>
                 ))}
               </ul>
             </div>
           )}
        </div>

        <div className="course-sidebar">
          {!isEnrolled ? (
            <div className="enrollment-card">
              <h3>Enroll in this Course</h3>
              <p>Start your learning journey with this comprehensive course.</p>
              <button onClick={handleEnroll} className="btn-primary">
                Enroll Now
              </button>
            </div>
          ) : (
            <div className="progress-card">
              <h3>Your Progress</h3>
              <div className="progress-info">
                <span className="progress-text">{enrollment.progress}% Complete</span>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${enrollment.progress}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="progress-controls">
                <label htmlFor="progress">Update Progress:</label>
                <input
                  type="range"
                  id="progress"
                  min="0"
                  max="100"
                  value={progress}
                  onChange={(e) => setProgress(parseInt(e.target.value))}
                  className="progress-slider"
                />
                <span>{progress}%</span>
                <button onClick={handleProgressUpdate} className="btn-secondary">
                  Update Progress
                </button>
              </div>
            </div>
          )}

          <div className="course-actions">
            <button onClick={() => navigate('/courses')} className="btn-secondary">
              Browse More Courses
            </button>
            {currentUser.role === 'author' && (
              <button onClick={handleDeleteCourse} className="btn-danger">
                Delete Course
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail; 