import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';
import Navbar from '../../components/Navbar/Navbar';
import './TakeTest.css';

const API_BASE_URL = 'https://mocktestapi.perppilot.com';

const TakeTest = () => {
  const { testId } = useParams();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(true);
  const [test, setTest] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [testSubmitted, setTestSubmitted] = useState(false);
  const [score, setScore] = useState({ correct: 0, wrong: 0, total: 0 });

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

  const handleOptionSelect = (questionId, optionId, isAnswer) => {
    setAnswers(prev => {
      const currentQuestion = test.mock_test_ques.find(q => q.id === questionId);
      const isMultiple = currentQuestion?.mock_test_quest_type?.question_type?.toLowerCase()?.includes('multiple');

      if (isMultiple) {
        // For multiple choice, maintain an array of selected options
        const prevAnswers = prev[questionId]?.selectedOptions || [];
        const updatedAnswers = prevAnswers.includes(optionId)
          ? prevAnswers.filter(id => id !== optionId)
          : [...prevAnswers, optionId];

        return {
          ...prev,
          [questionId]: {
            selectedOptions: updatedAnswers,
            isMultiple: true
          }
        };
      } else {
        // For single choice, maintain single selection
        return {
          ...prev,
          [questionId]: { optionId, isAnswer }
        };
      }
    });
  };

  const handleNext = () => {
    if (test) {
      setCurrentQuestion(prev => Math.min(prev + 1, test.mock_test_ques.length - 1));
    }
  };

  const handlePrev = () => {
    setCurrentQuestion(prev => Math.max(prev - 1, 0));
  };

  const handleSubmitTest = () => {
    if (test) {
      const total = test.mock_test_ques.length;
      const correct = Object.values(answers).filter(a => a.isAnswer === 1).length;
      setScore({ correct, wrong: total - correct, total });
      setTestSubmitted(true);
    }
  };

  const goBack = () => {
    navigate('/mocktest');
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading-container">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading questions...</span>
          </div>
        </div>
      </>
    );
  }

  if (testSubmitted) {
    return (
      <>
        <Navbar />
        <div className="score-card-container">
          <div className="score-card-content">
            <h2>Your quiz has been submitted!</h2>
            <h3>{test.title}</h3>
            <div className="score-card">
              <div className="score-item"><h4>Correct</h4><p>{score.correct}</p></div>
              <div className="score-item"><h4>Total</h4><p>{score.total}</p></div>
              <div className="score-item"><h4>Wrong</h4><p>{score.wrong}</p></div>
            </div>
            <button className="go-back-button" onClick={goBack}>Go Back</button>
          </div>
        </div>
      </>
    );
  }

  const currentQ = test?.mock_test_ques?.[currentQuestion];

  if (!currentQ) {
    return (
      <>
        <Navbar />
        <div className="loading-container">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading questions...</span>
          </div>
        </div>
      </>
    );
  }

  // Determine if question is multiple choice or single answer
  const isMultipleChoice = currentQ?.mock_test_quest_type?.question_type?.toLowerCase()?.includes('multiple');

  return (
    <>
      <Navbar />
      <div className="test-question-container">
        <div className="question-navigation">
          <h2>{test.title}</h2>
          <div className="question-list">
            {test.mock_test_ques.map((q, i) => (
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
          </div>

          <div className="question-body">
            <p>{currentQ?.question}</p>
            <div className="options">
              {currentQ?.mock_test_ques_options?.map((opt, i) => (
                <div key={opt.id} className="option">
                  <input
                    type={isMultipleChoice ? "checkbox" : "radio"}
                    id={`opt-${opt.id}`}
                    name={`question-${currentQ.id}`}
                    checked={isMultipleChoice 
                      ? answers[currentQ.id]?.selectedOptions?.includes(opt.id)
                      : answers[currentQ.id]?.optionId === opt.id
                    }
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
            {currentQuestion < test.mock_test_ques.length - 1 ? (
              <button className="next-button" onClick={handleNext}>Next</button>
            ) : (
              <button className="submit-button" onClick={handleSubmitTest}>Submit</button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default TakeTest;