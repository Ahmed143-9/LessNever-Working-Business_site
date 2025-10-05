import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Paginate from '../../components/Paginate';
import Select from 'react-select';
import Swal from 'sweetalert2';
import './MockTestList.css';

const API_BASE_URL = 'https://mocktestapi.perppilot.com';
const IMAGE_API_BASE_URL = 'https://mocktestadminapi.perppilot.com';

const MockTestList = () => {
  const navigate = useNavigate();
  const [showTestInitiate, setShowTestInitiate] = useState(false);
  const [loading, setLoading] = useState(true);
  const [mockTests, setMockTests] = useState([]);
  const [paginator, setPaginator] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTest, setSelectedTest] = useState(null);
  const [showPurchasePage, setShowPurchasePage] = useState(false);
  const [purchasedTests, setPurchasedTests] = useState([]);
  const [walletBalance, setWalletBalance] = useState(0);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [titleOptions, setTitleOptions] = useState([]);
  const [filters, setFilters] = useState({
    title: null
  });

  const fetchUserWalletData = async () => {
    try {
      if (isAuthenticated()) {
        const user = JSON.parse(localStorage.getItem('user'));
        const token = user?.access_token;
  
        const { data } = await axios.post(`${API_BASE_URL}/api/v1/me`, null, {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
            'Content-Type': 'application/json'
          }
        });
  
        if (data.status === 'success') {
          setWalletBalance(data.data.wallet.balance);
        }
      }
    } catch (err) {
      console.error('Failed to fetch wallet data:', err.response || err);
    }
  };
  
  useEffect(() => {
    fetchUserWalletData();
  }, []);

  // Load purchased tests from API
  const fetchPurchasedTests = async () => {
    if (isAuthenticated()) {
      try {
        const user = JSON.parse(localStorage.getItem('user'));
        const { data } = await axios.get(`${API_BASE_URL}/api/v1/purchase/list-paginate`, {
          headers: { Authorization: `Bearer ${user?.access_token}` }
        });
        
        if (data.status === 'success') {
          const purchasedTestsList = data.data.data.map(purchase => purchase.mock_test);
          setPurchasedTests(purchasedTestsList);
        }
      } catch (err) {
        console.error('Failed to fetch purchased tests:', err);
      }
    }
  };

  useEffect(() => {
    fetchPurchasedTests();
  }, []);

  const isAuthenticated = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    return !!(user?.access_token);
  };

  const fetchFilterOptions = async () => {
    try {
      const { data } = await axios.get(`${API_BASE_URL}/api/v1/mock-test/filter-data`);
      if (data.status === 'success') {
        setTitleOptions(data.data.title_list.map(item => ({
          value: item.value,
          label: item.label
        })));
      }
    } catch (err) {
      console.error('Failed to fetch filter options:', err);
    }
  };

  const fetchTests = async () => {
    setLoading(true);
    try {
      // Build query params for filtering
      const queryParams = new URLSearchParams();
      queryParams.append('page', currentPage);
      
      if (filters.title) {
        queryParams.append('mock_test_id', filters.title.value);
      }
      
      const { data } = await axios.get(`${API_BASE_URL}/api/v1/mock-test/list-paginate?${queryParams.toString()}`);
      if (data.status === 'success') {
        setMockTests(data.data.data || []);
        setPaginator(data.data.paginator || {});
      }
    } catch (err) {
      console.error('Failed to fetch tests:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFilterOptions();
    fetchTests();
  }, [currentPage]);

  // Refetch when filters change
  useEffect(() => {
    if (currentPage === 1) {
      fetchTests();
    } else {
      setCurrentPage(1);
    }
  }, [filters]);

  const handlePageChange = (page) => {
    if (page !== currentPage) {
      setCurrentPage(page);
      window.scrollTo(0, 0);
    }
  };
  const handleTestClick = async (testId) => {
    console.log('testId:', testId);
    const selectedMockTest = mockTests.find(test => test.id === testId);
    
    // For free tests, no login required
    if (selectedMockTest.price === 0) {
      navigate(`/test-initiate/${testId}`);
      return;
    }
    
    // For paid tests, login required
    if (!isAuthenticated()) {
      navigate('/login');
      return;
    }
    
    if (loading) return;
    
    setLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const token = user?.access_token;
      
      const { data } = await axios.get(`${API_BASE_URL}/api/v1/mock-test/single-data/${testId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (data.status === 'success') {
        // Check if test is free or already purchased
        if (purchasedTests.some(test => test.id === testId)) {
          navigate(`/test-initiate/${testId}`);
        } else {
          setSelectedTest(data.data);
          setShowPurchasePage(true);
          setShowTestInitiate(false);
        }
      }
    }  catch (err) {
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
      }
    } finally {
      setLoading(false);
    }
  };
  // const handleTestClick = async (testId) => {
  //   if (!isAuthenticated()) {
  //     navigate('/login');
  //     return;
  //   }
    
  //   if (loading) return;
    
  //   setLoading(true);
  //   try {
  //     const user = JSON.parse(localStorage.getItem('user'));
  //     const token = user?.access_token;
      
  //     const { data } = await axios.get(`${API_BASE_URL}/api/v1/mock-test/single-data/${testId}`, {
  //       headers: { Authorization: `Bearer ${token}` }
  //     });
      
  //     if (data.status === 'success') {
  //       // Check if test is free or already purchased
  //       if (data.data.price === 0 || purchasedTests.some(test => test.id === testId)) {
  //         // Navigate to the test initiate page
  //         navigate(`/test-initiate/${testId}`);
  //       } else {
  //         setSelectedTest(data.data);
  //         setShowPurchasePage(true);
  //       }
  //     }
  //   } catch (err) {
  //     if (err.response?.status === 401) {
  //       localStorage.removeItem('user');
  //       navigate('/login');
  //     } else {
  //       console.error('Failed to fetch test details:', err);
  //       Swal.fire({
  //         title: 'Error',
  //         text: 'Failed to load test details. Please try again.',
  //         icon: 'error'
  //       });
  //     }
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handlePurchaseTest = async () => {
    if (!selectedTest) return;
    
    // Show confirmation dialog before purchase
    Swal.fire({
      title: 'Confirm Purchase',
      text: `Are you sure you want to purchase this test for ৳${selectedTest.price}?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, purchase it!'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const user = JSON.parse(localStorage.getItem('user'));
          const response = await axios.post(
            `${API_BASE_URL}/api/v1/purchase/purchase`,
            {
              purchase_type_id: 1,
              mock_test_id: selectedTest.id
            },
            {
              headers: { Authorization: `Bearer ${user?.access_token}` }
            }
          );

          if (response.data.status === 'success') {
            // Refresh purchased tests list and wallet balance
            await fetchPurchasedTests();
            await fetchUserWalletData();
            
            Swal.fire(
              'Purchased!',
              'You have successfully purchased this test.',
              'success'
            ).then(() => {
              // After purchase, navigate to test initiate page
              navigate(`/test-initiate/${selectedTest.id}`);
            });
          }
        } catch (err) {
          console.error('Purchase failed:', err);
          Swal.fire(
            'Error',
            err.response?.data?.message || 'Failed to purchase the test. Please try again.',
            'error'
          );
        }
      }
    });
  };

  const goBack = () => {
    setSelectedTest(null);
    setShowPurchasePage(false);
  };

  const toggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };

  const handleFilterChange = (selectedOption) => {
    setFilters(prev => ({
      ...prev,
      title: selectedOption
    }));
  };

  const clearFilters = () => {
    setFilters({
      title: null
    });
  };

  if (loading && !selectedTest && !showPurchasePage) {
    return (
      <div className="loading-container">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (showPurchasePage && selectedTest) {
    return (
      <section className="purchase-page mt-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto">
              <div className="purchase-card mt-5">
                <div className="card-header">
                  <h2>Purchase Test</h2>
                </div>
                <div className="card-body">
                  <div className="test-info">
                    <div className="test-image">
                      <img
                        src={selectedTest.file_path ? `${IMAGE_API_BASE_URL}${selectedTest.file_path}` : "https://images.pexels.com/photos/3380743/pexels-photo-3380743.jpeg?auto=compress&cs=tinysrgb&w=600"}
                        alt={selectedTest.title}
                        onError={(e) => {
                          e.target.src = "https://images.pexels.com/photos/3380743/pexels-photo-3380743.jpeg?auto=compress&cs=tinysrgb&w=600";
                        }}
                      />
                    </div>
                    <div className="test-details">
                      <h3>{selectedTest.title}</h3>
                      <p>{selectedTest.desc}</p>
                      <div className="test-meta">
                        <div className="meta-item">
                          <span className="label">Price:</span>
                          <span className="value price">৳{selectedTest.price}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="wallet-info">
                    <h4>My Wallet</h4>
                    <div className="balance-card">
                      <div className="balance-label">Current Balance:</div>
                      <div className="balance-amount">৳{walletBalance}</div>
                    </div>
                    {walletBalance < selectedTest.price && (
                      <div className="insufficient-balance-warning">
                        <i className="fa fa-exclamation-triangle"></i>
                        Your current balance is insufficient to purchase this test.
                      </div>
                    )}
                  </div>
                </div>
                <div className="card-footer">
                  <button className="btn btn-secondary" onClick={goBack}>
                    Back to Tests
                  </button>
                  <button 
                    className="btn btn-primary"
                    onClick={handlePurchaseTest}
                    disabled={walletBalance < selectedTest.price}
                  >
                    Purchase Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="tests-page mt-5" id="tests">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="section-header d-flex justify-content-between align-items-center mb-4">
              <h2 className="section-title">Mock Tests</h2>
              <div className="actions-container">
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
            </div>

            {isFilterOpen && (
              <div className="filter-panel mb-4">
                <div className="row">
                  <div className="col-md-8 mb-3">
                    <label className="form-label">Filter by Test Title</label>
                    <Select
                      value={filters.title}
                      onChange={handleFilterChange}
                      options={titleOptions}
                      isClearable
                      placeholder="Select a test title..."
                      className="basic-select"
                      classNamePrefix="select"
                    />
                  </div>
                  <div className="col-md-4 mb-3 d-flex align-items-end">
                    <button 
                      className="btn btn-secondary w-100" 
                      onClick={clearFilters}
                    >
                      Clear Filter
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="row">
              {mockTests.length > 0 ? (
                mockTests.map((test) => (
                  <div key={test.id} className="col-lg-4 mb-4">
                    <div className="test-item" onClick={() => handleTestClick(test.id)}>
                      <div className="thumb">
                        <div className="price">
                          <span>{test.price > 0 ? `৳${test.price}` : 'Free'}</span>
                        </div>
                        <img
                          src={test.file_path ? `${IMAGE_API_BASE_URL}${test.file_path}` : "https://images.pexels.com/photos/3380743/pexels-photo-3380743.jpeg?auto=compress&cs=tinysrgb&w=600"}
                          alt={test.title}
                          onError={(e) => {
                            e.target.src = "https://images.pexels.com/photos/3380743/pexels-photo-3380743.jpeg?auto=compress&cs=tinysrgb&w=600";
                            e.stopPropagation(); // Prevent test click when handling image error
                          }}
                        />
                      </div>
                      <div className="down-content">
                        <h4>{test.title}</h4>
                        <p>{test.desc}</p>
                        <div className="questions-count">
                          {test.mock_test_ques?.length || 0} Questions
                        </div>
                        <button 
                          className={`btn ${purchasedTests.some(pt => pt.id === test.id) || test.price === 0 ? 'btn-success' : 'btn-primary'} purchase-btn`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleTestClick(test.id);
                          }}
                        >
                          {purchasedTests.some(pt => pt.id === test.id) || test.price === 0 ? 'Take Test' : 'Purchase'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-12 text-center mt-4">
                  <p>No mock tests available matching your criteria.</p>
                </div>
              )}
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

export default MockTestList;