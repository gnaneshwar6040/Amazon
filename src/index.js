import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import Home from './Home';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Login from './shared/Login';
import CreateAccount from './shared/CreateAccount';
import ResetPassword from './shared/ResetPassword';
import 'bootstrap-icons/font/bootstrap-icons.min.css'
import search from './products/search';
import SingleProduct from './products/SingleProduct';
import Addresses from './address/Addresses';
import AddAddress from './address/AddAddress';
import Cart from './products/Cart';
import Customers from './keus/customers';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // <React.StrictMode>
    <BrowserRouter>
        <Routes>
          <Route path='/' Component={Home}/>
          <Route path='/Login' Component={Login}/>
          <Route path='/Create-Account' Component={CreateAccount}/>
          <Route path='/reset-password' Component={ResetPassword}/>
          <Route path='/search-product' Component={search}/>
          <Route path='/product/:productId' Component={SingleProduct}/>
          <Route path='/address' Component={Addresses}/>
          <Route path='/addaddress' Component={AddAddress}/>
          <Route path='/cart' Component={Cart}/>
          <Route path='/keus-customers-data' Component={Customers}/>
        </Routes>
    </BrowserRouter>
  // </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
