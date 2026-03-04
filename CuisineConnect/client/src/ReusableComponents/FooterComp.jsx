import React from 'react';
import { Container } from 'react-bootstrap';


const Footer = () => {
  return (
    <footer className="footer">
      <Container className="text-center">
        <p>&copy; {new Date().getFullYear()} CuisineConnect. All rights reserved.</p>
        <div>
          <a href="/home">Home</a> | 
          <a href="/admin">Admin Dashboard</a> | 
          <a href="/menu"> Menu</a> | 
          <a href="/reserve-table"> Reserve Table</a> | 
          <a href="/all-orders"> All Orders</a> | 
          <a href="/cart"> Cart</a>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
