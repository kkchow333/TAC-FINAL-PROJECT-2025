import React from 'react';
import { Outlet } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import '../App.css';

export const Layout = () => {
  return (
    <div className="App" style={{ flexDirection: 'column', overflow: 'auto', justifyContent: 'flex-start' }}>
      <ToastContainer 
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocus
        draggable
        pauseOnHover
        theme="light"
      />
      <div style={{ width: '100%', flex: 1 }}>
        <Outlet />
      </div>
    </div>
  );
};
