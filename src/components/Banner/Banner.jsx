import React, { useState } from 'react';
import './Banner.css';

const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const collectionsData = {
    title: "Featured Collections",
    description: "Discover our curated selection of premium traditional and modern wear. Connect with trusted vendors and explore quality garments for all occasions.",
    items: [
      {
        id: 1,
        title: "Premium Sarees",
        description: "Explore our exclusive collection of handcrafted sarees from renowned vendors. Each piece tells a story of tradition and elegance.",
        image: "/assets/images/bn-1.jpg",
        buttonText: "EXPLORE COLLECTION"
      },
      {
        id: 2,
        title: "Premium Panjabi",
        description: "Find the perfect panjabi from our trusted vendors. Traditional designs meet contemporary style for every occasion.",
        image: "/assets/images/bn-2.jpg",
        buttonText: "VIEW COLLECTION"
      },
      {
        id: 3,
        title: "Children's Wear",
        description: "Quality and comfort combined in our children's collection. Carefully selected from the best vendors for your little ones.",
        image: "/assets/images/bn-3.jpg",
        buttonText: "DISCOVER MORE"
      },
      {
        id: 4,
        title: "Festival Collection",
        description: "Special collections for festive seasons. Partner with top vendors to bring you the finest traditional wear.",
        image: "/assets/images/bn-1.jpg",
        buttonText: "SHOP NOW"
      }
    ]
  };
  const nextSlide = () => {
    if (currentSlide < collectionsData.items.length - 3) {
      setCurrentSlide(currentSlide + 1);
    } else {
      setCurrentSlide(0);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    } else {
      setCurrentSlide(collectionsData.items.length - 3);
    }
  };

  // Get visible items based on current slide position
  const visibleItems = collectionsData.items.slice(currentSlide, currentSlide + 3);

  return (
    <section className="collections-banner" id="collections">
      <div className="container position-relative mt-5">
        <div className="row">
          <div className="col-12 text-center mb-5">
            <h2 className="section-title">{collectionsData.title}</h2>
            <p className="section-description">{collectionsData.description}</p>
          </div>
        </div>
        
        <button className="slider-nav prev-btn" onClick={prevSlide}>
          <span>&#10094;</span>
        </button>
        
        <div className="row">
          {visibleItems.map((item) => (
            <div key={item.id} className="col-md-4 mb-4">
              <div className="collection-item">
                <div className="collection-image">
                  <img src={item.image} alt={item.title} className="img-fluid" />
                </div>
                <div className="collection-info">
                  <h3 className="collection-title">{item.title}</h3>
                  <p className="collection-description">{item.description}</p>
                  <button className="btn-discover">{item.buttonText}</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <button className="slider-nav next-btn" onClick={nextSlide}>
          <span>&#10095;</span>
        </button>
      </div>
    </section>
  );
};

export default Banner;