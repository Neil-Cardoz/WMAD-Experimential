// src/StudentInfo.js
import React, { useState } from 'react';

function StudentInfo() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    year: '',
    branch: '',
    courses: [],
  });

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      courses: checked
        ? [...prev.courses, value]
        : prev.courses.filter((c) => c !== value),
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Student registered successfully!');
    console.log(formData);
  };

  return (
    <div style={{ margin: '20px' }}>
      <h2>Student Information Form</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>First Name: </label>
          <input
            name="firstName"
            type="text"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Last Name: </label>
          <input
            name="lastName"
            type="text"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Year: </label>
          <select name="year" value={formData.year} onChange={handleChange} required>
            <option value="">Select</option>
            <option value="1st">1st Year</option>
            <option value="2nd">2nd Year</option>
            <option value="3rd">3rd Year</option>
            <option value="4th">4th Year</option>
          </select>
        </div>

        <div>
          <label>Branch: </label>
          <label>
            <input
              type="radio"
              name="branch"
              value="CSE"
              checked={formData.branch === 'CSE'}
              onChange={handleChange}
            /> CSE
          </label>
          <label>
            <input
              type="radio"
              name="branch"
              value="AIML"
              checked={formData.branch === 'AIML'}
              onChange={handleChange}
            /> AIML
          </label>
          <label>
            <input
              type="radio"
              name="branch"
              value="ECE"
              checked={formData.branch === 'ECE'}
              onChange={handleChange}
            /> ECE
          </label>
        </div>

        <div>
          <label>Courses Offered:</label><br />
          <label>
            <input
              type="checkbox"
              value="DSA"
              onChange={handleCheckboxChange}
              checked={formData.courses.includes('DSA')}
            /> DSA
          </label>
          <label>
            <input
              type="checkbox"
              value="AI"
              onChange={handleCheckboxChange}
              checked={formData.courses.includes('AI')}
            /> AI
          </label>
          <label>
            <input
              type="checkbox"
              value="ML"
              onChange={handleCheckboxChange}
              checked={formData.courses.includes('ML')}
            /> ML
          </label>
        </div>

        <button style={{ marginTop: '10px' }} type="submit">Register</button>
      </form>
    </div>
  );
}

export default StudentInfo;
