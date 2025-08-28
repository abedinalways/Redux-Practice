import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/features/cart/cartSlice';

const AllProducts = ({ product }) => {
  const { name, price, description, image } = product || {}; 
  const dispatch = useDispatch();
  const handleCart = () => {
    dispatch(addToCart(product))
  }
  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure>
          <img
            src={image}
            alt={name} // Use dynamic alt text
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{name}</h2>
          <p>{description}</p>
          <p>Price: ${price}</p>
         
          <div className="card-actions justify-end">
            <button onClick={handleCart} className="btn btn-primary">Add To Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllProducts;
