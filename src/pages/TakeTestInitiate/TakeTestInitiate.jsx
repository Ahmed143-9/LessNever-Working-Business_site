import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';
import './TakeTestInitiate.css';
import Navbar from '../../components/Navbar/Navbar';

const API_BASE_URL = 'https://mocktestapi.perppilot.com';

const TakeTestInitiate = () => {
  const { testId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [test, setTest] = useState(null);

  useEffect(() => {
    const fetchTestData = async () => {
      if (!isAuthenticated()) {
        navigate('/login');
        return;
      }
      
      setLoading(true);
      try {
        const user = JSON.parse(localStorage.getItem('user'));
        const token = user?.access_token;
        
        const { data } = await axios.get(`${API_BASE_URL}/api/v1/mock-test/single-data/${testId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        if (data.status === 'success') {
          setTest(data.data);
        }
      } catch (err) {
        if (err.response?.status === 401) {
          localStorage.removeItem('user');
          navigate('/login');
        } else {
          console.error('Failed to fetch test details:', err);
          Swal.fire({
            title: 'Error',
            text: 'Failed to load test details. Please try again.',
            icon: 'error'
          });
          navigate('/mocktest');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchTestData();
  }, [testId, navigate]);

  const isAuthenticated = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    return !!(user?.access_token);
  };

  const handleContinue = () => {
    navigate(`/take-test/${testId}`);
  };

  const handleBack = () => {
    navigate('/mocktest');
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading-container">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </>
    );
  }

  if (!test) {
    return (
      <>
        <Navbar />
        <div className="error-container">
          <div className="alert alert-danger">
            Failed to load test information. Please try again.
          </div>
          <button className="btn btn-primary" onClick={handleBack}>
            Back to Tests
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="test-initiate-container">
        <div className="test-initiate-layout">
          <div className="left-panel">
            <h3>Hey {localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).name || 'User' : 'User'},</h3>
            
            <h1>Welcome to<br />{test.title}</h1>
            
            <div className="test-meta">
              <div className="meta-item">
                <div className="meta-label">Test duration</div>
                <div className="meta-value">{Math.floor(test.time_s / 60) || 60} mins</div>
              </div>
              
              <div className="meta-item">
                <div className="meta-label">No. of questions</div>
                <div className="meta-value">{test.mock_test_ques?.length || test.mock_test_ques_count || 0} questions</div>
              </div>
            </div>
          </div>
          
          <div className="right-panel">
            <h2>Instructions</h2>
            
            <ol className="instructions-list">
              <li>This is a timed test. Please make sure you are not interrupted during the test, as the timer cannot be paused once started.</li>
              <li>Please ensure you have a stable internet connection.</li>
              <li>Answer all questions to the best of your ability.</li>
              <li>You can navigate between questions using the question panel or the Previous/Next buttons.</li>
              <li>Your progress is saved as you answer each question.</li>
            </ol>
            
            <div className="action-buttons">
              <button className="back-btn" onClick={handleBack}>Back</button>
              <button className="continue-btn" onClick={handleContinue}>Continue</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TakeTestInitiate;