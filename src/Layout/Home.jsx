import React from 'react';
import AllProducts from '../Components/AllProducts';
import { useSelector } from 'react-redux';
import AddProduct from '../Components/AddProduct';

const Home = () => {
  const products = useSelector(state => state.products);
  console.log('Products:', products);

  return (
    <div className="grid lg:grid-cols-3 md:grid-cols-1 gap-8">
      <div className="col-span-2">
        <div className="grid grid-cols-2 gap-4">
          {products && products.length ? (
            products.map(product => (
              <AllProducts key={product.id} product={product} />
            ))
          ) : (
            <p>No products found</p>
          )}
        </div>
      </div>
      <div>
        <h1>Add New Product</h1>
        <AddProduct/>
      </div>
    </div>
  );
};

export default Home;
