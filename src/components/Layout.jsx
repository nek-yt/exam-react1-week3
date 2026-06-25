import React from 'react';
import { Outlet } from 'react-router';
import Header from './HF/Header';
import Footer from './HF/Footer';

const Layout = () => {
  return (
    <div className="">
      <Header />
      <main className="">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;