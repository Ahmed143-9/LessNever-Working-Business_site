import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../../components/Navbar/Navbar';
import './Wallet.css';

const API_BASE_URL = 'https://lessnever.com';

const Wallet = () => {
  const [walletData, setWalletData] = useState(null);
  const [vendorOrders, setVendorOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWalletData = async () => {
      try {
        const userString = localStorage.getItem('user');
        if (!userString) throw new Error('User not authenticated');
        
        const user = JSON.parse(userString);
        
        // Fetch wallet balance
        const balanceResponse = await axios.get(
          `${API_BASE_URL}/api/v1/wallet/balance/${user.userId}`,
          {
            headers: {
              'Authorization': `Bearer ${user.access_token}`,
              'Content-Type': 'application/json'
            }
          }
        );

        // Fetch vendor orders
        const ordersResponse = await axios.get(
          `${API_BASE_URL}/api/v1/order/vendor-orders`,
          {
            headers: {
              'Authorization': `Bearer ${user.access_token}`,
              'Content-Type': 'application/json'
            }
          }
        );

        if (balanceResponse.data.status === 'success' && ordersResponse.data.status === 'success') {
          setWalletData(balanceResponse.data.data);
          setVendorOrders(ordersResponse.data.data.data);
        }
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      }
    };

    fetchWalletData();
  }, []);

  const getCommissionOrders = () => {
    return vendorOrders.filter(order => 
      order.payment_status === 'paid' && 
      order.delivery_status === 'delivered' &&
      parseFloat(order.wallet_amount) > 0
    );
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="wallet-page">
      <Navbar />
      <div className="container py-5">
        <div className="wallet-container">
          <h2 className="wallet-title">My Wallet</h2>
          
          {/* Wallet Balance Card */}
          <div className="wallet-balance-card mb-5">
            <div className="balance-info">
              <span className="balance-label">Available Balance</span>
              <span className="balance-amount">
                ৳{parseFloat(walletData?.balance || 0).toFixed(2)}
              </span>
            </div>
            <div className="wallet-note">
              <p>Updated at: {formatDate(walletData?.updated_at)}</p>
            </div>
          </div>

          {/* Commission Breakdown */}
          <div className="commission-breakdown">
            <h3 className="breakdown-title">Commission Breakdown</h3>
            
            {getCommissionOrders().length > 0 ? (
              <div className="commission-list">
                {getCommissionOrders().map(order => (
                  <div key={order.id} className="commission-item">
                    <div className="order-info">
                      <div className="order-id">Order #{order.id}</div>
                      <div className="order-date">{formatDate(order.updated_at)}</div>
                    </div>
                    <div className="commission-details">
                      <span className="product-name">{order.product_info.name}</span>
                      <span className="commission-amount">
                        + ৳{parseFloat(order.wallet_amount).toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-commissions">
                No commissions earned yet. Commissions will appear here once orders are completed.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wallet;