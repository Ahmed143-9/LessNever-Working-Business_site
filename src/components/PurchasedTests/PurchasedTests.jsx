import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../Navbar/Navbar';
import TakeTestInitiate from '../../pages/TakeTestInitiate/TakeTestInitiate';

const API_BASE_URL = 'https://mocktestapi.perppilot.com';
const IMAGE_API_BASE_URL = 'https://mocktestapi.perppilot.com';

const PurchasedTests = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [purchasedTests, setPurchasedTests] = useState([]);
  const [selectedTest, setSelectedTest] = useState(null);
  const [showTestInitiate, setShowTestInitiate] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [testSubmitted, setTestSubmitted] = useState(false);
  const [score, setScore] = useState({ correct: 0, wrong: 0, total: 0 });

  useEffect(() => {
    fetchPurchasedTests();
  }, []);

  const isAuthenticated = () => {
    const user = localStorage.getItem('user');
    return !!user;
  };

  const fetchPurchasedTests = async () => {
    if (!isAuthenticated()) {
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const response = await axios.get(`${API_BASE_URL}/api/v1/purchase/list-paginate`, {
        headers: { Authorization: `Bearer ${user?.access_token}` }
      });

      if (response.data.status === 'success') {
        // Fix: Extract the actual mock tests from the purchase data
        const purchasedTestsList = response.data.data.data.map(purchase => purchase.mock_test);
        setPurchasedTests(purchasedTestsList);
      }
    } catch (err) {
      console.error('Failed to fetch purchased tests:', err);
      if (err.response?.status === 401) {
        localStorage.removeItem('user');
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleTestClick = async (testId) => {
    if (!isAuthenticated()) {
      navigate('/login');
      return;
    }
    
    if (loading) return;
    
    setLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const { data } = await axios.get(`${API_BASE_URL}/api/v1/mock-test/single-data/${testId}`, {
        headers: { Authorization: `Bearer ${user?.access_token}` }
      });
      
      if (data.status === 'success') {
        setSelectedTest(data.data);
        setShowTestInitiate(true);
      }
    } catch (err) {
      console.error('Failed to fetch test details:', err);
      if (err.response?.status === 401) {
        localStorage.removeItem('user');
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleStartTest = () => {
    setShowTestInitiate(false);
    setCurrentQuestion(0);
    setAnswers({});
    setTestSubmitted(false);
  };

  const handleBackFromInitiate = () => {
    setSelectedTest(null);
    setShowTestInitiate(false);
  };

  const handleOptionSelect = (questionId, optionId, isAnswer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: { optionId, isAnswer }
    }));
  };

  const handleNext = () => {
    if (currentQuestion < selectedTest.mock_test_ques.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const handleSubmitTest = async () => {
    // Calculate scores
    if (selectedTest) {
      const total = selectedTest.mock_test_ques.length;
      const correct = Object.values(answers).filter(a => a.isAnswer === 1).length;
      setScore({ correct, wrong: total - correct, total });
      setTestSubmitted(true);
    }
  };

  const goBack = () => {
    setSelectedTest(null);
    setCurrentQuestion(0);
    setAnswers({});
    setTestSubmitted(false);
  };

  if (loading && !purchasedTests.length) {
    return (
      <div className="loading-container">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (showTestInitiate && selectedTest) {
    return (
      <TakeTestInitiate
        test={selectedTest}
        onContinue={handleStartTest}
        onBack={handleBackFromInitiate}
      />
    );
  }

  if (testSubmitted) {
    return (
      <div className="score-card-container">
        <Navbar />
        <div className="score-card-content">
          <h2>Your quiz has been submitted!</h2>
          <h3>{selectedTest.title}</h3>
          <div className="score-card">
            <div className="score-item"><h4>Correct</h4><p>{score.correct}</p></div>
            <div className="score-item"><h4>Total</h4><p>{score.total}</p></div>
            <div className="score-item"><h4>Wrong</h4><p>{score.wrong}</p></div>
          </div>
          <button className="go-back-button" onClick={goBack}>Go Back</button>
        </div>
      </div>
    );
  }

  if (selectedTest && !showTestInitiate) {
    const currentQ = selectedTest.mock_test_ques[currentQuestion];

    return (
      <div className="test-question-container">
        <Navbar />
        <div className="question-navigation">
          <h2>{selectedTest.title}</h2>
          <div className="question-list">
            {selectedTest.mock_test_ques.map((q, i) => (
              <div
                key={q.id}
                className={`question-number ${i === currentQuestion ? 'active' : ''} ${answers[q.id] ? 'answered' : ''}`}
                onClick={() => setCurrentQuestion(i)}
              >
                Q{String(i + 1).padStart(2, '0')}
              </div>
            ))}
          </div>
          <button className="back-button" onClick={goBack}>Back to Tests</button>
        </div>

        <div className="question-content">
          <div className="question-header">
            <h3>Question {String(currentQuestion + 1).padStart(2, '0')}</h3>
            <div className="question-type">{currentQ?.mock_test_quest_type?.question_type || 'Single Answer'}</div>
          </div>

          <div className="question-body">
            <p>{currentQ?.question}</p>
            <div className="options">
              {currentQ?.mock_test_ques_options?.map((opt, i) => (
                <div key={opt.id} className="option">
                  <input
                    type="radio"
                    id={`opt-${opt.id}`}
                    name={`question-${currentQ.id}`}
                    checked={answers[currentQ.id]?.optionId === opt.id}
                    onChange={() => handleOptionSelect(currentQ.id, opt.id, opt.is_answer)}
                  />
                  <label htmlFor={`opt-${opt.id}`}>
                    {String.fromCharCode(65 + i)}: {opt.title}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="question-footer">
            <button className="prev-button" onClick={handlePrev} disabled={currentQuestion === 0}>
              Previous
            </button>
            {currentQuestion < selectedTest.mock_test_ques.length - 1 ? (
              <button className="next-button" onClick={handleNext}>Next</button>
            ) : (
              <button className="submit-button" onClick={handleSubmitTest}>Submit</button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="purchased-tests-page mt-5">
      <Navbar />
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="section-header mb-4 mt-5">
              <h2 className="section-title">My Purchased Tests</h2>
            </div>

            <div className="row">
              {purchasedTests.length > 0 ? (
                purchasedTests.map((test) => (
                  <div key={test.id} className="col-lg-4 mb-4">
                    <div className="test-item">
                      <div className="thumb">
                        <div className="price">
                          <span>Purchased</span>
                        </div>
                        <img
                          src={test.file_path ? `${IMAGE_API_BASE_URL}${test.file_path}` : "https://images.pexels.com/photos/3380743/pexels-photo-3380743.jpeg?auto=compress&cs=tinysrgb&w=600"}
                          alt={test.title}
                          onError={(e) => {
                            e.target.src = "https://images.pexels.com/photos/3380743/pexels-photo-3380743.jpeg?auto=compress&cs=tinysrgb&w=600";
                          }}
                        />
                      </div>
                      <div className="down-content">
                        <div className="date">
                          <h6>
                            {new Date(test.created_at).toLocaleDateString('en-US', {
                              month: 'short',
                            })}{' '}
                            <span>{new Date(test.created_at).getDate()}</span>
                          </h6>
                        </div>
                        <h4>{test.title}</h4>
                        <p>{test.desc}</p>
                        <div className="questions-count">
                          {test.mock_test_ques?.length || test.mock_test_ques_count || 0} Questions
                        </div>
                        <button 
                          className="btn btn-success take-test-btn"
                          onClick={() => handleTestClick(test.id)}
                          disabled={loading}
                        >
                          {loading ? 'Loading...' : 'Take Test'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-12 text-center mt-4">
                  <p>You haven't purchased any tests yet.</p>
                  <button 
                    className="btn btn-primary mt-3"
                    onClick={() => navigate('/mocktest')}
                  >
                    Browse Tests
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PurchasedTests;