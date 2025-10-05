import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Paginate from '../../components/Paginate';
import Select from 'react-select';
import Swal from 'sweetalert2';
import Navbar from '../../components/Navbar/Navbar';
import './Shop.css'; // You'll need to create this CSS file

const API_BASE_URL = 'https://lessnever.com/api';
const IMAGE_API_BASE_URL = "https://lessnever.com/api/public";

const Shop = () => {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [paginator, setPaginator] = useState({});
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);

  // Order related states
  const [orderDetails, setOrderDetails] = useState({
    customer_name: '',
    location: '',
    phone: '',
    email: '',
    quantity: 1,
    product_id: null,
    product_info: null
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

  // Tab toggle state - Products or Orders
  const [activeTab, setActiveTab] = useState('products');
  const [orders, setOrders] = useState([]);
  const [ordersPageinator, setOrdersPaginator] = useState({});
  const [ordersCurrentPage, setOrdersCurrentPage] = useState(1);

  const fetchProducts = async (page = currentPage) => {
    setLoading(true);
    try {
      // Build query params for filtering
      const queryParams = new URLSearchParams();
      queryParams.append('page', page);
      
      if (filters.gender) {
        queryParams.append('gender', filters.gender.value);
      }
      
      if (filters.size) {
        queryParams.append('size', filters.size.value);
      }
  
      if (filters.price_range) {
        queryParams.append('price_range', filters.price_range.value);
      }
      
      console.log('Fetching products with params:', queryParams.toString());
      
      // No authorization needed for these endpoints
      const { data } = await axios.post(
        `${API_BASE_URL}/v1/shop-products/paginate?${queryParams.toString()}`
      );
      
      console.log('API Response:', data);
      
      if (data.status === 'success') {
        setProducts(data.data.data || []);
        setPaginator(data.data || {});
        console.log('Paginator data:', data.data);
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

  const fetchOrders = async (page = ordersCurrentPage) => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams();
      queryParams.append('page', page);
      
      console.log('Fetching orders with params:', queryParams.toString());
      
      const { data } = await axios.post(
        `${API_BASE_URL}/v1/shop-orders/paginate?${queryParams.toString()}`
      );
      
      console.log('Orders API Response:', data);
      
      if (data.status === 'success') {
        setOrders(data.data.data || []);
        setOrdersPaginator(data.data || {});
      }
    } catch (err) {
      console.error('Failed to fetch orders:', err);
      Swal.fire({
        title: 'Error',
        text: 'Failed to load orders. Please try again.',
        icon: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch on component mount and tab change
  useEffect(() => {
    if (activeTab === 'products') {
      fetchProducts(currentPage);
    } else if (activeTab === 'orders') {
      fetchOrders(ordersCurrentPage);
    }
  }, [activeTab]);

  // Fetch products when page changes
  useEffect(() => {
    if (activeTab === 'products') {
      fetchProducts(currentPage);
    }
  }, [currentPage]);

  // Fetch orders when orders page changes
  useEffect(() => {
    if (activeTab === 'orders') {
      fetchOrders(ordersCurrentPage);
    }
  }, [ordersCurrentPage]);

  // Refetch when filters change (reset to page 1)
  useEffect(() => {
    if (activeTab === 'products') {
      setCurrentPage(1);
      fetchProducts(1);
    }
  }, [filters]);

  const handlePageChange = (page) => {
    console.log('Page change requested:', page, 'Current tab:', activeTab);
    
    if (activeTab === 'products') {
      setCurrentPage(page);
      window.scrollTo(0, 0);
    } else if (activeTab === 'orders') {
      setOrdersCurrentPage(page);
      window.scrollTo(0, 0);
    }
  };

  const handleProductClick = async (productId) => {
    if (loading) return;
    
    setLoading(true);
    try {
      const { data } = await axios.get(
        `${API_BASE_URL}/v1/shop-products/show/${productId}`
      );
      
      if (data.status === 'success') {
        setSelectedProduct(data.data);
        setOrderDetails({
          customer_name: '',
          location: '',
          phone: '',
          email: '',
          quantity: 1,
          product_id: data.data.id,
          product_info: data.data
        });
        setShowOrderModal(true);
      }
    } catch (err) {
      console.error('Failed to fetch product details:', err);
      Swal.fire({
        title: 'Error',
        text: 'Failed to load product details. Please try again.',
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

  // Order Modal Functions
  const handleOrderNowClick = (product) => {
    setSelectedProduct(product);
    setOrderDetails({
      customer_name: '',
      location: '',
      phone: '',
      email: '',
      quantity: 1,
      product_id: product.id,
      product_info: product
    });
    setShowOrderModal(true);
  };

  const handleOrderDetailsChange = (e) => {
    const { name, value } = e.target;
    setOrderDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleQuantityChange = (change) => {
    const newQuantity = Math.max(1, orderDetails.quantity + change);
    setOrderDetails(prev => ({
      ...prev,
      quantity: newQuantity
    }));
  };

  const handleCancelOrder = () => {
    setShowOrderModal(false);
    setSelectedProduct(null);
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    
    try {
      // Prepare order payload
      const orderPayload = {
        ...orderDetails
      };
      
      // Make API call to place order
      const response = await axios.post(
        `${API_BASE_URL}/v1/shop-orders/store`, 
        orderPayload
      );
      
      if (response.data.status === 'success') {
        Swal.fire({
          title: 'Success',
          text: 'Order placed successfully!',
          icon: 'success'
        });
        
        setShowOrderModal(false);
        setSelectedProduct(null);
        
        // Switch to orders tab to show the new order
        setActiveTab('orders');
        setOrdersCurrentPage(1);
        fetchOrders(1);
      }
    } catch (err) {
      console.error('Failed to place order:', err);
      Swal.fire({
        title: 'Error',
        text: err.response?.data?.message || 'Failed to place order. Please try again.',
        icon: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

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
    <section className="shop-page mt-5" id="shop">
      <div className="container">
        <div className="row">
          <Navbar/>
          <div className="col-lg-12">
            <div className="section-header mt-5 d-flex justify-content-between align-items-center mb-4">
              <h2 className="section-title text-center">Our E-Commerce Shop</h2>
              <div className="tab-navigation">
                <ul className="nav nav-pills">
                  <li className="nav-item">
                    <button 
                      className={`nav-link ${activeTab === 'products' ? 'active' : ''}`} 
                      onClick={() => setActiveTab('products')}
                    >
                      Products
                    </button>
                  </li>
                  <li className="nav-item">
                    {/* <button 
                      className={`nav-link ${activeTab === 'orders' ? 'active' : ''}`} 
                      onClick={() => setActiveTab('orders')}
                    >
                      My Orders
                    </button> */}
                  </li>
                </ul>
              </div>
            </div>

            {activeTab === 'products' && (
              <>
                <div className="actions-container d-flex justify-content-end mb-3">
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

                <div className="row">
                  {products.length > 0 ? (
                    products.map((product) => (
                      <div key={product.id} className="col-lg-4 mb-4">
                        <div className="product-item card h-100">
                        <img
  src={product.image ? `${IMAGE_API_BASE_URL}/${product.image}` : "https://images.pexels.com/photos/4427652/pexels-photo-4427652.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"}
  className="card-img-top"
  alt={product.name}
  onError={(e) => {
    e.target.onerror = null;
    e.target.src = "https://images.pexels.com/photos/4427652/pexels-photo-4427652.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";
  }}
/>

                          <div className="card-body">
                            <h5 className="card-title">{product.name}</h5>
                            <p className="card-text">{product.description}</p>
                            <div className="product-meta mb-3">
                              <div className="badge bg-primary me-2">৳{product.price}</div>
                              <div className="badge bg-secondary me-2">{product.gender}</div>
                              <div className="badge bg-info me-2">{product.size}</div>
                              <div className="badge bg-dark">{product.price_range}</div>
                            </div>
                            <div className="d-flex justify-content-center">
                              <button 
                                className="btn btn-primary w-100"
                                onClick={() => handleOrderNowClick(product)}
                              >
                                Order Now
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="col-12 text-center mt-4">
                      <p>No products available matching your criteria.</p>
                    </div>
                  )}
                </div>

                {paginator && paginator.total_pages > 1 && (
                  <div className="col-12 mt-4">
                    <Paginate
                      paginator={paginator}
                      pagechanged={handlePageChange}
                      currentPage={currentPage}
                    />
                  </div>
                )}
              </>
            )}

            {activeTab === 'orders' && (
              <div className="orders-container">
                <div className="table-responsive">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Product</th>
                        <th>Customer</th>
                        <th>Quantity</th>
                        <th>Payment Status</th>
                        <th>Delivery Status</th>
                        <th>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.length > 0 ? (
                        orders.map((order, index) => (
                          <tr key={order.id}>
                            <td>{((ordersCurrentPage - 1) * (ordersPageinator.per_page || 10)) + index + 1}</td>
                            <td>
                              <div className="d-flex align-items-center">
                              <img 
  src={order.product_info.image ? `${IMAGE_API_BASE_URL}/${order.product_info.image}` : "https://images.pexels.com/photos/4427652/pexels-photo-4427652.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"} 
  alt={order.product_info.name}
  className="img-thumbnail me-2"
  style={{ width: '50px', height: '50px' }}
  onError={(e) => {
    e.target.onerror = null;
    e.target.src = "https://images.pexels.com/photos/4427652/pexels-photo-4427652.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";
  }}
/>

                                <div>
                                  <h6 className="mb-0">{order.product_info.name}</h6>
                                  <small>৳{order.product_info.price}</small>
                                </div>
                              </div>
                            </td>
                            <td>
                              <div>
                                <p className="mb-0">{order.customer_name}</p>
                                <small>{order.email}</small>
                              </div>
                            </td>
                            <td>{order.quantity}</td>
                            <td>
                              <span className={`badge ${order.payment_status === 'paid' ? 'bg-success' : 'bg-warning'}`}>
                                {order.payment_status}
                              </span>
                            </td>
                            <td>
                              <span className={`badge ${
                                order.delivery_status === 'delivered' ? 'bg-success' : 
                                order.delivery_status === 'processing' ? 'bg-primary' : 
                                'bg-secondary'
                              }`}>
                                {order.delivery_status}
                              </span>
                            </td>
                            <td>{new Date(order.created_at).toLocaleDateString()}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="7" className="text-center">
                            No orders found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {ordersPageinator && ordersPageinator.total_pages > 1 && (
                  <div className="col-12 mt-4">
                    <Paginate
                      paginator={ordersPageinator}
                      pagechanged={handlePageChange}
                      currentPage={ordersCurrentPage}
                    />
                  </div>
                )}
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
    src={selectedProduct.image ? `${IMAGE_API_BASE_URL}/${selectedProduct.image}` : "https://images.pexels.com/photos/4427652/pexels-photo-4427652.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"} 
  className="img-fluid mb-3 " 
  alt={selectedProduct.name} 
  onError={(e) => {
    e.target.onerror = null;
    e.target.src = "https://images.pexels.com/photos/4427652/pexels-photo-4427652.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";
  }}
/>
                      <p><strong>Name:</strong> {selectedProduct.name}</p>
                      <p><strong>Price:</strong> ৳{selectedProduct.price}</p>
                      <p><strong>Gender:</strong> {selectedProduct.gender}</p>
                      <p><strong>Size:</strong> {selectedProduct.size}</p>
                      <p><strong>Price Range:</strong> {selectedProduct.price_range}</p>
                    </div>
                  </div>
                  <div className="col-md-7">
                    <div className="order-form">
                      <h5>Customer Information</h5>
                      <form>
                        <div className="mb-3">
                          <label htmlFor="customer_name" className="form-label">Name</label>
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
                              disabled={orderDetails.quantity <= 1}
                            >
                              <i className="fa fa-minus"></i>
                            </button>
                            <span className="mx-3">{orderDetails.quantity}</span>
                            <button 
                              type="button" 
                              className="btn btn-sm btn-outline-secondary" 
                              onClick={() => handleQuantityChange(1)}
                            >
                              <i className="fa fa-plus"></i>
                            </button>
                          </div>
                        </div>
                        <div className="order-total alert alert-info">
                          <p className="mb-0">
                            <strong>Total Price:</strong> ৳{(selectedProduct.price * orderDetails.quantity).toFixed(2)}
                          </p>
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
                  disabled={loading || !orderDetails.customer_name || !orderDetails.location || !orderDetails.phone || !orderDetails.email}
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

export default Shop;