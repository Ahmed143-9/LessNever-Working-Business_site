import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import './Courses.css';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Courses = () => {
  const bestSellingItems = [
    {
      id: 1,
      image: 'assets/images/course-01.jpg',
      title: 'Basic White T-Shirt',
      price: '$29.99',
    },
    {
      id: 2,
      image: 'https://themewagon.github.io/kaira/images/banner-image-3.jpg',
      title: 'Crop Top & Jeans',
      price: '$49.99',
    },
    {
      id: 3,
      image: 'https://themewagon.github.io/kaira/images/banner-image-6.jpg',
      title: 'Floral Summer Dress',
      price: '$39.99',
    },
    {
      id: 4,
      image: 'assets/images/course-02.jpg',
      title: 'Casual Denim Jacket',
      price: '$59.99',
    },
    {
      id: 5,
      image: 'https://themewagon.github.io/kaira/images/product-image-3.jpg',
      title: 'Striped Cotton Shirt',
      price: '$34.99',
    }
  ];

  return (
    <section className="best-selling-section" id="best-selling">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">BEST SELLING ITEMS</h2>
          <a href="#" className="view-all">VIEW ALL PRODUCTS</a>
        </div>
        
        <div className="products-slider">
          <Swiper
            modules={[Navigation, Pagination]}
            navigation={{
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev',
            }}
            spaceBetween={30}
            slidesPerView={3}
            breakpoints={{
              320: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="best-selling-swiper"
          >
            {bestSellingItems.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="product-item">
                  <div className="product-image">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className="product-info">
                    <h3 className="product-title">{item.title}</h3>
                    <p className="product-price">{item.price}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          
          <div className="swiper-button-prev"></div>
          <div className="swiper-button-next"></div>
        </div>
      </div>
    </section>
  );
};

export default Courses;