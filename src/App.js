import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/home/Home';
import Mocktest from './pages/Mocktest/Mocktest';
import Register from './components/Register/Register';
import Login from './components/Login/Login';
import ProfilePage from './pages/Profile/Profile';
import ForgotPass from './components/ForgotPassword/ForgotPass';
import Passcodeverify from './components/ForgetPassCodeVerify/Passcodeverify';
import Resetpassword from './components/ResetPassword/Resetpassword';
import PurchasedTests from './components/PurchasedTests/PurchasedTests';
import TakeTestInitiate from './pages/TakeTestInitiate/TakeTestInitiate';
import TakeTest from './pages/TakeTest/TakeTest';
import Product from './pages/Product/Product';
import Wallet from './pages/Wallet/Wallet';
import Shop from './pages/Shop/Shop';
import Order from './pages/Order/Order';
import Storage from './pages/Storage/Storage';
import About from './pages/About/About';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/wallet" element={<Wallet />} />
        <Route path="/about" element={<About />} />
        <Route path="/order" element={<Order />} />
        <Route path="/storage" element={<Storage />} />
        <Route path="/product" element={<Product />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forget-password" element={<ForgotPass />} />
        <Route path="/passcodeverify" element={<Passcodeverify/>} />
        <Route path="/reset-password" element={<Resetpassword />} />
        <Route path="/profile" element={<ProfilePage/>} />
        <Route path="/purchased-tests" element={<PurchasedTests/>} />
        <Route path="/test-initiate/:testId" element={<TakeTestInitiate />} />
        <Route path="/take-test/:testId" element={<TakeTest />} />
      </Routes>
    </Router>
  );
};

export default App;