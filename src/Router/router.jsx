import React from 'react';
import { createBrowserRouter } from 'react-router';
import Root from '../Root/Root';
import Home from '../Layout/Home';
import Product from '../page/Product';
import Order from '../page/Order';

const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      {
        path: '/',
        index: true,
        Component:Home
      },
      {
        path: '/product',
        Component:Product
      },
      {
        path: '/order',
        Component:Order
      }
    ]
  }
])

export default router;