import React from 'react';
import Navbar from '../Components/Navbar';
import { Outlet } from 'react-router';

const Root = () => {
  return (
    <div className='md:mx-16 relative'>
      <Navbar />
      <Outlet/>
    </div>
  );
};

export default Root;