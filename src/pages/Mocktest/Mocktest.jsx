import React from 'react';
import Navbar from '../../components/Navbar/Navbar';

import './Mocktest.css';
import MockTestList from '../MockTestList/MockTestList';

const Mocktest = () => {
  return (
    <div className="mocktest-page">
      <Navbar className="bg-dark"/>
    
      <MockTestList/>
    </div>
  );
};

export default Mocktest;