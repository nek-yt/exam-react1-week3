import React, { Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { Backdrop, CircularProgress } from '@mui/material';

import Layout from './components/Layout';
import { Home, Blog, Contact, Service, Categories } from './router/router';

const Loader = () => (
  <Backdrop
    sx={(theme) => ({
      color: '#fff',
      zIndex: theme.zIndex.drawer + 1,
      backgroundColor: 'rgba(255, 255, 255, 0.8)'
    })}
    open={true}
  >
    <CircularProgress size={60} thickness={4} sx={{ color: 'primary.main' }} />
  </Backdrop>
);

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: 
        <Suspense fallback={<Loader />}>
          <Home />
        </Suspense>
      },
      {
        path: 'con',
        element: 
        <Suspense fallback={<Loader />}>
          <Contact />
        </Suspense>
      },
      {
        path: 'blog',
        element: 
        <Suspense fallback={<Loader />}>
          <Blog />
        </Suspense>
      },
      {
        path: 'ser',
        element: 
        <Suspense fallback={<Loader />}>
          <Service />
        </Suspense>
      },
      {
        path: 'car',
        element: 
        <Suspense fallback={<Loader />}>
          <Categories />
        </Suspense>
      },
    ]
  }
]);

export default function App() {
  return <RouterProvider router={router} />;
}