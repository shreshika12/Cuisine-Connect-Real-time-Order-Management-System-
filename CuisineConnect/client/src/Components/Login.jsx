import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../redux/actions/authActions'; // Import action

const Login = () => {
  const navigate = useNavigate(); // Initialize useNavigate
  const dispatch = useDispatch();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState(''); // For handling login errors

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('https://cc-server-2nnj.onrender.com/api/login', { email, password });
      console.log('Login response:', response.data);
      
      // Handle login success (e.g., save token, redirect)
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('email', response.data.email); // Store email
      dispatch(loginSuccess({ userId: response.data.userId, email: response.data.email })); // Adjust as necessary

      navigate('/home');
    } catch (error) {
      setErrorMessage('Invalid credentials. Please try again.'); // Set error message
      console.error('Login error:', error);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>Login</h2>
        {errorMessage && <p className="error-message">{errorMessage}</p>} {/* Display error message */}
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
          />
          <button type="submit">Login</button>
        </form>
        <p>
          Don't have an account? <a href="/register">Register here</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
