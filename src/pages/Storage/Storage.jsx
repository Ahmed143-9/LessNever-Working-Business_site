import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import './Storage.css';

const BASE_URL = "https://lessnever.com";

const Storage = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user?.access_token) {
      setIsAuthenticated(true);
      navigate('/product');
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
  
    try {
      const response = await fetch(`${BASE_URL}/api/v1/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });
  
      const data = await response.json();
  
      if (data.status === 'success') {
        localStorage.setItem('user', JSON.stringify({
          name: data.data.user.name,
          email: data.data.user.email,
          userId: data.data.user.id || data.data.user.userId,
          access_token: data.data.token || data.data.user.access_token,
          roles: data.data.roles,
          permissions: data.data.permissions
        }));
        setIsAuthenticated(true);
        navigate('/product');
      } else {
        setError('Invalid credentials or account not activated.');
      }
    } catch (err) {
      setError('An error occurred. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const openPreSeminarForm = () => {
    window.open('https://docs.google.com/forms/d/e/1FAIpQLSfkAUoRitcYmOKEwoXXKZ64oWcGZZ9IyFAzcBj2Hp6-DFX3PQ/viewform', '_blank');
  };

  return (
    <div className="storage-page">
      <div className="container">
        <div className="row align-items-center justify-content-between">
          <div className="col-md-6 left-section">
            <h1 className="brand-title">StorageApp</h1>
            <p className="brand-tagline">
              Manage your storage efficiently and effectively.
            </p>
            <div className="pre-seminar-card">
              <h3>Join Our Pre-Seminar</h3>
              <p>
                Learn about advanced storage management techniques and best practices.
              </p>
              <div className="d-flex gap-3 justify-content-center">
                <button
                  className="btn btn-primary btn-lg flex-1"
                  onClick={openPreSeminarForm}
                >
                  Register for Pre-Seminar
                </button>
                <Link
                  to="/"
                  className="btn btn-primary btn-lg flex-1"
                >
                  Back To Home
                </Link>
              </div>
            </div>
          </div>
          <div className="col-md-5">
            <div className="login-card">
              <form onSubmit={handleLogin}>
                {error && (
                  <div className="alert alert-danger" role="alert">
                    {error}
                  </div>
                )}
                <div className="mb-3">
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    placeholder="Email address"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="password"
                    className="form-control form-control-lg"
                    placeholder="Password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary btn-lg w-100"
                  disabled={loading}
                >
                  {loading ? 'Logging in...' : 'Log In'}
                </button>
              </form>
  
              <Link
                to="/register"
                className="btn btn-success btn-lg w-100 mt-3"
              >
                Create New Account
              </Link>
  
              <div className="text-center mt-3">
                <Link to="/forget-password" className="forgot-password-link">
                  Forgotten password?
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Storage;