import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCourse } from '../contexts/CourseContext';
import './AddCourse.css';

const AddCourse = () => {
  const navigate = useNavigate();
  const { addCourse } = useCourse();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    duration: '',
    level: 'Beginner',
    syllabus: []
  });
  const [syllabusItem, setSyllabusItem] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const addSyllabusItem = () => {
    if (syllabusItem.trim()) {
      setFormData({
        ...formData,
        syllabus: [...formData.syllabus, syllabusItem.trim()]
      });
      setSyllabusItem('');
    }
  };

  const removeSyllabusItem = (index) => {
    setFormData({
      ...formData,
      syllabus: formData.syllabus.filter((_, i) => i !== index)
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    try {
      if (!formData.title || !formData.description || !formData.category || !formData.duration) {
        throw new Error('Please fill in all required fields');
      }

      addCourse(formData);
      navigate('/courses');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="add-course">
      <div className="add-course-header">
        <h1>Add New Course</h1>
        <p>Create a new course for students to enroll in</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="add-course-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="title">Course Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter course title"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category *</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select category</option>
              <option value="Programming">Programming</option>
              <option value="Design">Design</option>
              <option value="Business">Business</option>
              <option value="Marketing">Marketing</option>
              <option value="Technology">Technology</option>
              <option value="Language">Language</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter course description"
            rows="4"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="duration">Duration *</label>
            <input
              type="text"
              id="duration"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              placeholder="e.g., 8 weeks, 20 hours"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="level">Level</label>
            <select
              id="level"
              name="level"
              value={formData.level}
              onChange={handleChange}
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Syllabus (Optional)</label>
          <div className="syllabus-input">
            <input
              type="text"
              value={syllabusItem}
              onChange={(e) => setSyllabusItem(e.target.value)}
              placeholder="Add syllabus item"
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSyllabusItem())}
            />
            <button type="button" onClick={addSyllabusItem} className="btn-secondary">
              Add
            </button>
          </div>
          
          {formData.syllabus.length > 0 && (
            <div className="syllabus-list">
              {formData.syllabus.map((item, index) => (
                <div key={index} className="syllabus-item">
                  <span>{item}</span>
                  <button
                    type="button"
                    onClick={() => removeSyllabusItem(index)}
                    className="remove-btn"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="form-actions">
          <button type="button" onClick={() => navigate('/courses')} className="btn-secondary">
            Cancel
          </button>
          <button type="submit" className="btn-primary">
            Create Course
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCourse; 