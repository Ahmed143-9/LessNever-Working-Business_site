import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Paginate from '../../components/Paginate';
import Select from 'react-select';
import Swal from 'sweetalert2';
import './Product.css';
import Navbar from '../../components/Navbar/Navbar';

const API_BASE_URL = 'https://lessnever.com';
const IMAGE_BASE_URL = 'https://lessnever.com/api/public';

const categories = [
  'Saree', 
  'Panjabe', 
  'Saree&Panjabe Combo', 
  'Watch', 
  'Curi', 
  'Panjabi&Men Combo', 
  'Saree&Womens Combo', 
  'Baby Footwear'
];

const Product = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [paginator, setPaginator] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [orderQuantity, setOrderQuantity] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [orderDetails, setOrderDetails] = useState({
    customer_name: '',
    location: '',
    phone: '',
    email: '',
    quantity: 1,
    product_id: null,
    selling_price: 0
  });
  
  // Filter options
  const [filters, setFilters] = useState({
    gender: null,
    size: null,
    price_range: null
  });

  const [filterOptions, setFilterOptions] = useState({
    gender: [
      { value: 'gents', label: 'Gents' },
      { value: 'ladies', label: 'Ladies' },
      { value: 'unisex', label: 'Unisex' }
    ],
    size: [
      { value: 'small', label: 'Small' },
      { value: 'medium', label: 'Medium' },
      { value: 'large', label: 'Large' }
    ],
    price_range: [
      { value: 'low range', label: 'Low Range' },
      { value: 'mid range', label: 'Mid Range' },
      { value: 'high range', label: 'High Range' }
    ]
  });

  const isAuthenticated = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    return !!(user?.access_token);
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      // Build query params for filtering
      const queryParams = new URLSearchParams();
      queryParams.append('page', currentPage);
      
      if (filters.gender) {
        queryParams.append('gender', filters.gender.value);
      }
      
      if (filters.size) {
        queryParams.append('size', filters.size.value);
      }
  
      if (filters.price_range) {
        queryParams.append('price_range', filters.price_range.value);
      }
      
      const token = JSON.parse(localStorage.getItem('user'))?.access_token;
      const headers = { 
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      };
      
      const { data } = await axios.post(
        `${API_BASE_URL}/api/v1/product/paginate?${queryParams.toString()}`, 
        {},
        { headers }
      );
      
      if (data.status === 'success') {
        const fetchedProducts = data.data.data || [];
        setAllProducts(fetchedProducts);
        setProducts(fetchedProducts);
        setPaginator(data.data.paginator || {});
      }
    } catch (err) {
      console.error('Failed to fetch products:', err);
      Swal.fire({
        title: 'Error',
        text: 'Failed to load products. Please try again.',
        icon: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [currentPage]);

  // Refetch when filters change
  useEffect(() => {
    if (currentPage === 1) {
      fetchProducts();
    } else {
      setCurrentPage(1);
    }
  }, [filters]);

  // Filter products by category
  useEffect(() => {
    if (selectedCategory === 'all') {
      setProducts(allProducts);
    } else {
      const filtered = allProducts.filter(product => 
        product.category === selectedCategory
      );
      setProducts(filtered);
    }
  }, [selectedCategory, allProducts]);

  const handlePageChange = (page) => {
    if (page !== currentPage) {
      setCurrentPage(page);
      window.scrollTo(0, 0);
    }
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleOrderNowClick = (product) => {
    setSelectedProduct(product);
    setOrderQuantity(1);
    setOrderDetails({
      customer_name: '',
      location: '',
      phone: '',
      email: '',
      quantity: 1,
      product_id: product.id,
      selling_price: (product.price * 1.1).toFixed(2)
    });
    setShowOrderModal(true);
  };

  const handleOrderDetailsChange = (e) => {
    const { name, value } = e.target;
    setOrderDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleQuantityChange = (change) => {
    const newQuantity = Math.max(1, orderQuantity + change);
    setOrderQuantity(newQuantity);
    setOrderDetails(prev => ({
      ...prev,
      quantity: newQuantity,
    }));
  };

  const handleCancelOrder = () => {
    setShowOrderModal(false);
    setSelectedProduct(null);
    setOrderQuantity(1);
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    
    try {
      const token = JSON.parse(localStorage.getItem('user'))?.access_token;
      const headers = { 
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      };

      const sellingPrice = parseFloat(orderDetails.selling_price);
      const productPrice = parseFloat(selectedProduct.price);
      
      if (sellingPrice <= productPrice) {
        throw new Error('Selling price must be greater than product price');
      }

      const response = await axios.post(
        `${API_BASE_URL}/api/v1/order/store`, 
        {
          ...orderDetails,
          product_info: selectedProduct,
          selling_price: sellingPrice
        },
        { headers }
      );
      
      if (response.data.status === 'success') {
        Swal.fire({
          title: 'Success',
          text: 'Order placed successfully!',
          icon: 'success'
        });
        
        setShowOrderModal(false);
        setSelectedProduct(null);
      }
    } catch (err) {
      console.error('Failed to place order:', err);
      Swal.fire({
        title: 'Error',
        text: err.response?.data?.message || err.message || 'Failed to place order. Please try again.',
        icon: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (selectedOption, { name }) => {
    setFilters(prev => ({
      ...prev,
      [name]: selectedOption
    }));
  };

  const clearFilters = () => {
    setFilters({
      gender: null,
      size: null,
      price_range: null
    });
  };

  const toggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };

  const groupProductsByCategory = () => {
    const grouped = {};
    categories.forEach(category => {
      grouped[category] = allProducts.filter(product => product.category === category);
    });
    return grouped;
  };

  const renderProductCard = (product) => (
    <div key={product.id} className="col-xl-3 col-lg-4 col-md-6 mb-4">
      <div className="product-card card h-100 border-0">
        <div className="product-image-container">
          <img
            src={product.image ? `${IMAGE_BASE_URL}${product.image}` : "https://via.placeholder.com/300"}
            className="product-image"
            alt={product.name}
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/300";
            }}
          />
        </div>
        <div className="card-body text-center">
          <h5 className="product-title">{product.name}</h5>
          <div className="product-price">৳{product.price}</div>
        </div>
        <div className="product-details-hover">
          <h6>{product.name}</h6>
          <p><strong>Price:</strong> ৳{product.price}</p>
          <p><strong>Category:</strong> {product.category}</p>
          <p><strong>Gender:</strong> {product.gender}</p>
          <p><strong>Size:</strong> {product.size}</p>
          <p><strong>Price Range:</strong> {product.price_range}</p>
          {product.description && (
            <p><strong>Description:</strong> {product.description}</p>
          )}
          <button 
            className="order-btn btn w-100 mt-3"
            onClick={() => handleOrderNowClick(product)}
          >
            Order Now
          </button>
        </div>
      </div>
    </div>
  );

  if (loading && !showOrderModal) {
    return (
      <div className="loading-container">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <section className="products-page mt-5" id="products">
      <div className="container">
        <div className="row">
          <Navbar/>
          <div className="col-lg-12">
            <div className="section-header mt-5 d-flex justify-content-between align-items-center mb-4">
              <h2 className="section-title">Products</h2>
              <div className="filter-container">
                <button 
                  className="filter-button" 
                  onClick={toggleFilter} 
                  aria-label="Toggle filter"
                >
                  <i className={`fa fa-filter ${isFilterOpen ? 'active' : ''}`}></i>
                </button>
              </div>
            </div>

            {/* Category Buttons */}
            <div className="category-buttons">
              <button 
                className={`category-btn all-categories ${selectedCategory === 'all' ? 'active' : ''}`}
                onClick={() => handleCategoryChange('all')}
              >
                All Categories
              </button>
              {categories.map(category => (
                <button 
                  key={category}
                  className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            {isFilterOpen && (
              <div className="filter-panel mb-4">
                <div className="row">
                  <div className="col-md-4 mb-3">
                    <label className="form-label">Gender</label>
                    <Select
                      name="gender"
                      value={filters.gender}
                      onChange={(option, meta) => handleFilterChange(option, meta)}
                      options={filterOptions.gender}
                      isClearable
                      placeholder="Select gender..."
                      className="basic-select"
                      classNamePrefix="select"
                    />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label">Size</label>
                    <Select
                      name="size"
                      value={filters.size}
                      onChange={(option, meta) => handleFilterChange(option, meta)}
                      options={filterOptions.size}
                      isClearable
                      placeholder="Select size..."
                      className="basic-select"
                      classNamePrefix="select"
                    />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label">Price Range</label>
                    <Select
                      name="price_range"
                      value={filters.price_range}
                      onChange={(option, meta) => handleFilterChange(option, meta)}
                      options={filterOptions.price_range}
                      isClearable
                      placeholder="Select price range..."
                      className="basic-select"
                      classNamePrefix="select"
                    />
                  </div>
                  <div className="col-md-12 mb-3 d-flex justify-content-end">
                    <button 
                      className="btn btn-secondary" 
                      onClick={clearFilters}
                    >
                      Clear Filters
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Products Display */}
            {selectedCategory === 'all' ? (
              // Show all products grouped by category
              <>
                {categories.map(category => {
                  const categoryProducts = allProducts.filter(product => product.category === category);
                  if (categoryProducts.length === 0) return null;
                  
                  return (
                    <div key={category} className="category-section">
                      <h3 className="category-section-title">{category}</h3>
                      <div className="row">
                        {categoryProducts.slice(0, 4).map(product => renderProductCard(product))}
                      </div>
                    </div>
                  );
                })}
              </>
            ) : (
              // Show filtered products
              <div className="row">
                {products.length > 0 ? (
                  products.map(product => renderProductCard(product))
                ) : (
                  <div className="col-12">
                    <div className="empty-state">
                      <i className="fa fa-inbox"></i>
                      <h4>No products found</h4>
                      <p>No products available in the selected category or matching your criteria.</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Pagination - only show when not showing all categories */}
            {selectedCategory !== 'all' && paginator.total_pages > 1 && (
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

      {/* Order Modal */}
      {showOrderModal && selectedProduct && (
        <div className="modal d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Place Order</h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={handleCancelOrder}
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-5">
                    <div className="product-details">
                      <h5>Product Information</h5>
                      <img 
                        src={selectedProduct.image ? `${IMAGE_BASE_URL}${selectedProduct.image}` : "https://via.placeholder.com/300"} 
                        className="img-fluid mb-3 product-modal-image" 
                        alt={selectedProduct.name} 
                        onError={(e) => {
                          e.target.src = "https://via.placeholder.com/300";
                        }}
                      />
                      <p><strong>Name:</strong> {selectedProduct.name}</p>
                      <p><strong>Price:</strong> ৳{selectedProduct.price}</p>
                      <p><strong>Category:</strong> {selectedProduct.category}</p>
                      <p><strong>Gender:</strong> {selectedProduct.gender}</p>
                      <p><strong>Size:</strong> {selectedProduct.size}</p>
                      {selectedProduct.description && (
                        <p><strong>Description:</strong> {selectedProduct.description}</p>
                      )}
                    </div>
                  </div>
                  <div className="col-md-7">
                    <div className="order-form">
                      <h5>Order Details</h5>
                      <form>
                        <div className="mb-3">
                          <label htmlFor="customer_name" className="form-label">Customer Name</label>
                          <input 
                            type="text" 
                            className="form-control" 
                            id="customer_name" 
                            name="customer_name"
                            value={orderDetails.customer_name} 
                            onChange={handleOrderDetailsChange}
                            required
                          />
                        </div>

                        <div className="mb-3">
                          <label htmlFor="location" className="form-label">Location</label>
                          <input 
                            type="text" 
                            className="form-control" 
                            id="location" 
                            name="location"
                            value={orderDetails.location} 
                            onChange={handleOrderDetailsChange}
                            required
                          />
                        </div>

                        <div className="mb-3">
                          <label htmlFor="phone" className="form-label">Phone</label>
                          <input 
                            type="tel" 
                            className="form-control" 
                            id="phone" 
                            name="phone"
                            value={orderDetails.phone} 
                            onChange={handleOrderDetailsChange}
                            required
                          />
                        </div>

                        <div className="mb-3">
                          <label htmlFor="email" className="form-label">Email</label>
                          <input 
                            type="email" 
                            className="form-control" 
                            id="email" 
                            name="email"
                            value={orderDetails.email} 
                            onChange={handleOrderDetailsChange}
                            required
                          />
                        </div>

                        <div className="mb-3">
                          <label className="form-label">Quantity</label>
                          <div className="quantity-control d-flex align-items-center">
                            <button 
                              type="button" 
                              className="btn btn-sm btn-outline-secondary" 
                              onClick={() => handleQuantityChange(-1)}
                              disabled={orderQuantity <= 1}
                            >
                              <i className="fa fa-minus"></i>
                            </button>
                            <span className="mx-3">{orderQuantity}</span>
                            <button 
                              type="button" 
                              className="btn btn-sm btn-outline-secondary" 
                              onClick={() => handleQuantityChange(1)}
                            >
                              <i className="fa fa-plus"></i>
                            </button>
                          </div>
                        </div>

                        <div className="mb-3">
                          <label htmlFor="selling_price" className="form-label">
                            Selling Price (per unit)
                          </label>
                          <input
                            type="number"
                            className="form-control"
                            id="selling_price"
                            name="selling_price"
                            value={orderDetails.selling_price}
                            onChange={handleOrderDetailsChange}
                            step="0.01"
                            min={selectedProduct.price + 0.01}
                            required
                          />
                          {orderDetails.selling_price <= selectedProduct.price && (
                            <div className="text-danger mt-1">
                              Selling price must be greater than product price (৳{selectedProduct.price})
                            </div>
                          )}
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={handleCancelOrder}
                >
                  Cancel
                </button>
                <button 
                  type="button" 
                  className="btn btn-primary" 
                  onClick={handlePlaceOrder}
                  disabled={
                    loading || 
                    !orderDetails.customer_name || 
                    !orderDetails.location || 
                    !orderDetails.phone || 
                    !orderDetails.email ||
                    parseFloat(orderDetails.selling_price) <= parseFloat(selectedProduct.price)
                  }
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Processing...
                    </>
                  ) : (
                    'Place Order'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Product;