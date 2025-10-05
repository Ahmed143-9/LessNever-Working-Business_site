import React, { useState } from 'react';
import Paginate from '../Paginate';
import './Metting.css';

const Meeting = () => {
  // Mock data in JSON structure
  const mockMeetingsData = {
    status: 'success',
    data: {
      data: [
        {
          id: 1,
          title: "New Arrivals Collection",
          desc: "Discover our latest fashion items with premium quality and stylish designs.",
          price: 29.99,
          created_at: "2023-06-15T10:30:00",
          file_path: "https://themewagon.github.io/kaira/images/banner-image-1.jpg"
        },
        {
          id: 2,
          title: "Summer Fashion Trends",
          desc: "Stay cool and stylish with our summer collection featuring breathable fabrics.",
          price: 24.99,
          created_at: "2023-06-18T14:45:00",
          file_path: "https://themewagon.github.io/kaira/images/banner-image-3.jpg"
        },
        {
          id: 3,
          title: "Casual Wear Essentials",
          desc: "Everyday comfort meets style with our casual wear collection for all occasions.",
          price: 19.99,
          created_at: "2023-06-20T09:15:00",
          file_path: "https://themewagon.github.io/kaira/images/banner-image-6.jpg"
        },
        {
          id: 4,
          title: "Premium Accessories",
          desc: "Complete your look with our premium accessories that add the perfect finishing touch.",
          price: 34.99,
          created_at: "2023-06-22T16:30:00",
          file_path: "https://themewagon.github.io/kaira/images/banner-image-1.jpg"
        }
      ],
      paginator: {
        total: 12,
        per_page: 4,
        current_page: 1,
        total_pages: 3
      }
    }
  };

  const [meetings, setMeetings] = useState(mockMeetingsData.data.data);
  const [paginator, setPaginator] = useState(mockMeetingsData.data.paginator);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);

  // Categories for the sidebar
  const categories = [
    "New Arrivals",
    "Summer Collection",
    "Winter Essentials",
    "Accessories",
    "Footwear"
  ];

  const handlePageChange = (page) => {
    if (page !== currentPage) {
      setLoading(true);
      // Simulate API call delay
      setTimeout(() => {
        setCurrentPage(page);
        // Update paginator to reflect the new page
        setPaginator({
          ...paginator,
          current_page: page
        });
        setLoading(false);
        window.scrollTo(0, 0);
      }, 500);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <section className="upcoming-meetings" id="meetings">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="section-heading">
              <h2>OUR NEW ARRIVALS</h2>
              <a href="#" className="view-all">VIEW ALL PRODUCTS</a>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="categories">
              <h4>Product Categories</h4>
              <ul>
                {categories.map((category, index) => (
                  <li key={index}><a href="#">{category}</a></li>
                ))}
              </ul>
              <div className="main-button-red">
                <a href="/product">All Products</a>
              </div>
            </div>
          </div>
          <div className="col-lg-8">
            <div className="row">
              {meetings.map((meeting, index) => (
                <div className="col-lg-6" key={meeting.id || index}>
                  <div className="meeting-item">
                    <div className="thumb">
                      <div className="price">
                        <span>${meeting.price?.toFixed(2) || '0.00'}</span>
                      </div>
                      <a href={`/meeting/${meeting.id}`}>
                        <img 
                          src={meeting.file_path || `assets/images/meeting-0${(index % 4) + 1}.jpg`}
                          alt={meeting.title}
                          onError={(e) => {
                            e.target.src = `assets/images/meeting-0${(index % 4) + 1}.jpg`;
                          }}
                        />
                      </a>
                    </div>
                    <div className="down-content">
                      <div className="date">
                        <h6>
                          {new Date(meeting.created_at).toLocaleDateString('en-US', {
                            month: 'short'
                          })}{' '}
                          <span>{new Date(meeting.created_at).getDate()}</span>
                        </h6>
                      </div>
                      <a href={`/meeting/${meeting.id}`}>
                        <h4>{meeting.title}</h4>
                      </a>
                      <p>{meeting.desc || 'No description available.'}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {paginator.total_pages > 1 && (
              <div className="col-12 mt-4">
                <Paginate
                  paginator={paginator}
                  pagechanged={handlePageChange}
                  currentPage={currentPage}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Meeting;