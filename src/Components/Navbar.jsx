import { MenuIcon, ShoppingCart } from 'lucide-react';
import React from 'react';
import { useSelector } from 'react-redux';
import { Link, NavLink } from 'react-router';

const Navbar = () => {
  const carts = useSelector((state) => state.carts);
  const cartsItemNo=carts.reduce((total, product)=>total+product.quantity,0)
  return (
    <>
      <div className="navbar flex bg-gray-800 sticky top-0 rounded-2xl shadow-2xl z-100 text-white px-4">
        <div className="navbar-start">
          <h2 className='inline-block md:hidden'><MenuIcon/></h2>
          <h1>BigShop</h1>
        </div>
        <div className="navbar-center">
          <ul className="hidden md:flex items-center justify-center gap-8">
            <li>
              <NavLink to='/'>Home</NavLink>
            </li>
            <li>
              <NavLink to='/product'>Products</NavLink>
            </li>
            <li>
              <NavLink to='/order'>Order</NavLink>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          <ul className="flex items-center gap-3 justify-center">
            <li className='flex flex-col'>
              <span className='badge badge-sm indicator-item'>{cartsItemNo}</span>
              <ShoppingCart />
            </li>
            <li>
              <div className="avatar">
                <div className="ring-primary ring-offset-base-100 w-6 rounded-full ring-2 ring-offset-2">
                  <img src="https://i.ibb.co/sptbdQDq/pexels-jonathanborba-19456424.jpg" />
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Navbar;