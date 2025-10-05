import React, { useState } from 'react';
import './Fact.css';

const Fact = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const reviews = [
    {
      id: 1,
      text: "More than expected crazy soft, flexible and best fitted white simple denim shirt.",
      author: "CASUAL WAY"
    },
    {
      id: 2,
      text: "Best fitted white denim shirt more than expected crazy soft, flexible design.",
      author: "STREET STYLE"
    },
    {
      id: 3,
      text: "Comfortable and stylish, perfect for everyday wear. Highly recommended!",
      author: "URBAN FASHION"
    },
    {
      id: 4,
      text: "Quality material with great attention to detail. Exactly what I was looking for.",
      author: "MODERN TRENDS"
    }
  ];

  const getPrevIndex = () => (currentSlide === 0 ? reviews.length - 1 : currentSlide - 1);
  const getNextIndex = () => (currentSlide === reviews.length - 1 ? 0 : currentSlide + 1);

  const handleDotClick = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="reviews-section">
      <div className="container">
        <h2 className="reviews-title">WE LOVE GOOD COMPLIMENT</h2>
        
        <div className="review-slider">
          <div className="reviews-container">
            <div className="review-item prev">
              <p className="review-text">{reviews[getPrevIndex()].text}</p>
              <p className="review-author">{reviews[getPrevIndex()].author}</p>
            </div>
            
            <div className="review-item current">
              <p className="review-text">{reviews[currentSlide].text}</p>
              <p className="review-author">{reviews[currentSlide].author}</p>
            </div>
            
            <div className="review-item next">
              <p className="review-text">{reviews[getNextIndex()].text}</p>
              <p className="review-author">{reviews[getNextIndex()].author}</p>
            </div>
          </div>
          
          <div className="review-dots">
            {reviews.map((_, index) => (
              <button
                key={index}
                className={`dot ${currentSlide === index ? 'active' : ''}`}
                onClick={() => handleDotClick(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Fact;