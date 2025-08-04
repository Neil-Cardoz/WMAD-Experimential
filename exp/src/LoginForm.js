// src/LoginForm.js
import React, { useState } from 'react';
import StudentInfo from './StudentInfo';

function LoginForm() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [prn, setPrn] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Login form submitted');
    setIsLoggedIn(true);
  };

  if (isLoggedIn) return <StudentInfo />;

  return (
    <div style={{ margin: '20px' }}>
      <h2>Login Form</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>PRN: </label>
          <input
            type="text"
            value={prn}
            onChange={(e) => setPrn(e.target.value)}
            required
          />
        </div>
        <div style={{ marginTop: '10px' }}>
          <label>Password: </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button style={{ marginTop: '10px' }} type="submit">Login</button>
      </form>
    </div>
  );
}

export default LoginForm;
