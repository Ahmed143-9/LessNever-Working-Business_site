import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Register.css';
import Swal from 'sweetalert2';
const API_BASE_URL = 'https://lessnever.com';

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setError('');
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const registerResponse = await axios.post(`${API_BASE_URL}/api/v1/signup`, {
        name: formData.name,
        email: formData.email,
        password: formData.password
      });

      if (registerResponse.data.status === 'success') {
        setLoading(false);
        Swal.fire({
          title: 'Registration Successful!',
          text: 'Thank you for registering. Please wait for admin approval before logging in.',
          icon: 'success',
          confirmButtonText: 'Go to Home',
          allowOutsideClick: false
        }).then((result) => {
          if (result.isConfirmed) {
            navigate('/');
          }
        });
      }
    } catch (err) {
      setLoading(false);
      if (err.response?.data?.message) {
        setError(Array.isArray(err.response.data.message) 
          ? err.response.data.message[0] 
          : err.response.data.message);
      } else {
        setError('Registration failed. Please try again.');
      }
    }
  };

  return (
    <div className="register-page">
      <div className="register-background"></div>
      <div className="container">
        <div className="register-container">
          <h2 className="register-title">Create Your Account</h2>
          
          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="register-form">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                className="form-control"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                className="form-control"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                className="form-control"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <small className="form-text text-muted">
                Password must contain at least 8 characters.
              </small>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary w-100"
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div className="divider">
            <span>or</span>
          </div>

          <p className="login-redirect">
            Already have an account? <a href="/login">Log In</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;