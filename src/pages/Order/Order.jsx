import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Paginate from '../../components/Paginate';
import './Order.css';
import Navbar from '../../components/Navbar/Navbar';

const API_BASE_URL = 'https://lessnever.com';
const IMAGE_BASE_URL = 'https://lessnever.com/api/public';

const Order = () => {
  const [orders, setOrders] = useState([]);
  const [paginator, setPaginator] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchVendorOrders = async () => {
      try {
        const user = JSON.parse(localStorage.getItem('user'));
        if (!user?.access_token) throw new Error('Authentication required');

        const response = await axios.get(
          `${API_BASE_URL}/api/v1/order/vendor-orders?page=${currentPage}`,
          {
            headers: {
              Authorization: `Bearer ${user.access_token}`,
              Accept: 'application/json'
            }
          }
        );

        if (response.data.status === 'success') {
          setOrders(response.data.data.data);
          setPaginator(response.data.data.paginator);
        }
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      }
    };

    fetchVendorOrders();
  }, [currentPage]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const statusBadgeStyle = (status) => ({
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '0.85rem',
    backgroundColor: {
      paid: '#28a745',
      unpaid: '#dc3545',
      delivered: '#28a745',
      processing: '#ffc107',
      on_the_way: '#17a2b8'
    }[status.toLowerCase()] || '#6c757d'
  });

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger m-4">
        Error: {error}. Please try reloading the page.
      </div>
    );
  }

  return (
    <div className="order-management">
      <Navbar />
      <div className="container px-4 py-5 mt-5">
        <h2 className="mb-4 fw-bold text-primary">Order Management</h2>
        
        <div className="card shadow-sm ms-auto">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="bg-light">
                  <tr>
                    {/* <th>Order ID</th> */}
                    <th>Customer</th>
                    <th>Product Details</th>
                    <th>Qty</th>
                    <th>Total</th>
                    <th>Wallet</th>
                    <th>Payment</th>
                    <th>Delivery</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      {/* <td>#{order.id}</td> */}
                      <td>
                        <div className="d-flex flex-column">
                          <strong>{order.customer_name}</strong>
                          <small>{order.email}</small>
                          <small>{order.phone}</small>
                        </div>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <img
                            src={`${IMAGE_BASE_URL}${order.product_info.image}`}
                            alt={order.product_info.name}
                            className="img-thumbnail me-3"
                            style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                            onError={(e) => {
                              e.target.src = `${IMAGE_BASE_URL}/default-product.jpg`;
                            }}
                          />
                          <div>
                            <div className="fw-bold">{order.product_info.name}</div>
                            <small className="text-muted">
                              {order.product_info.gender} | {order.product_info.size}
                            </small>
                          </div>
                        </div>
                      </td>
                      <td>{order.quantity}</td>
                      <td>৳{(order.selling_price * order.quantity).toFixed(2)}</td>
                      <td className="text-success fw-bold">৳{order.wallet_amount}</td>
                      <td>
                        <span className="badge" style={statusBadgeStyle(order.payment_status)}>
                          {order.payment_status}
                        </span>
                      </td>
                      <td>
                        <span className="badge" style={statusBadgeStyle(order.delivery_status)}>
                          {order.delivery_status.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td>
                        {new Date(order.created_at).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {orders.length === 0 && (
              <div className="text-center py-5">
                <h5 className="text-muted">No orders found</h5>
                <p className="text-muted">Your orders will appear here once you make sales</p>
              </div>
            )}
          </div>
        </div>

        {paginator.total_pages > 1 && (
          <div className="mt-4 d-flex justify-content-center">
            <Paginate
              paginator={paginator}
              pagechanged={handlePageChange}
              currentPage={currentPage}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Order;