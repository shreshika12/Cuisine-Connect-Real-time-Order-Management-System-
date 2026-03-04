// src/App.js
import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from "./Components/Home";
import Menu from './Components/Menu';
import Reservation from './Components/Reservation';
import AllOrders from './Components/AllOrders';
import Cart from './Components/Cart';
import Login from './Components/Login';
import Register from './Components/Register';
import AdminDashboard from './Components/AdminDashboard';
import { Elements } from '@stripe/react-stripe-js'; // Import Elements
import { loadStripe } from '@stripe/stripe-js';


const stripePromise = loadStripe('pk_test_51QKcIFFQuaYsVoVkDIa1bzysWr4MZrPB3RZXVhh7fNQjhfnFCwMBMq1mKchkHZcXwKjxak70drBVAoRNAp3zB4EA00RcBqr2aD');

function App() {
  return (
    <Router>
      <div>
      <Elements stripe={stripePromise}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/home" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/reserve-table" element={<Reservation />} />
          <Route path="/all-orders" element={<AllOrders />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
        </Elements>
      </div>
    </Router>
  );
}

export default App;
