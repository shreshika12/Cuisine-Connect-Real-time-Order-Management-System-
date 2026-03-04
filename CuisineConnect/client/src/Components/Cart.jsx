import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increaseQuantity, decreaseQuantity, removeFromCart, clearCart  } from '../redux/actions/cartActions';
import NavbarTop from '../ReusableComponents/NavbarTop';
import { Button, Container, Row, Col, Card } from 'react-bootstrap';
import axios from 'axios'; // Use axios to send order to backend
import Footer from '../ReusableComponents/FooterComp';

import {loadStripe} from '@stripe/stripe-js';
import {
  PaymentElement,
  Elements,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';

export default function Cart() {
  const cartItems = useSelector(state => state.cart.cartItems);
  // const user = useSelector(state => state.auth.user); // Assuming you have user info in redux state
  const dispatch = useDispatch();

  const totalAmount = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const [orderType, setOrderType] = React.useState("dine-in"); // Default order type
  const [customizations, setCustomizations] = React.useState({ addOns: "", spiceLevel: "medium" }); // Default customizations

  const stripe = useStripe();
  const elements = useElements();

  // Function to handle checkout
  const handleCheckout = async () => {
    if (cartItems.length === 0) return;

    const orderData = {
      userId: localStorage.getItem("email"),
      items: cartItems,
      totalAmount: totalAmount,
      orderType: orderType, // Include the selected order type
      customizations: customizations // Include customizations
    };

    const stripePromise = loadStripe('pk_test_51QKcIFFQuaYsVoVkDIa1bzysWr4MZrPB3RZXVhh7fNQjhfnFCwMBMq1mKchkHZcXwKjxak70drBVAoRNAp3zB4EA00RcBqr2aD');

    const response = await axios.post('https://cc-server-2nnj.onrender.com/api/payment/create-payment-intent', { totalAmount });
    const session = await response;
    console.log('Session:', session);
    

    try {
      await axios.post('https://cc-server-2nnj.onrender.com/api/orders/create', orderData);
      const result = await stripe.redirectToCheckout({
        sessionId: session.data.id,
      });
      alert('Order placed successfully!');
      // Clear the cart after checkout
      dispatch(clearCart()); // Dispatch an action to clear the cart
    } catch (error) {
      console.error('Error during checkout:', error);
      alert('Failed to place order');
    }
  };

  return (
    <>
      <NavbarTop />
      <Container className="cart-page">
        <h2 className="text-center mb-4">Your Cart</h2>
        {cartItems.length === 0 ? (
          <p className="empty-cart">Your cart is empty</p>
        ) : (
          <>
            <Row>
            <div className="order-options mb-3">
              <h5>Select Order Type:</h5>
              <select value={orderType} onChange={(e) => setOrderType(e.target.value)}>
                <option value="dine-in">Dine-In</option>
                <option value="takeaway">Takeaway</option>
                <option value="delivery">Delivery</option>
              </select>

              <h5 className="mt-3">Customize Your Order:</h5>
              <div>
                <label>Add-Ons: </label>
                <input
                  type="text"
                  placeholder="E.g., extra cheese, extra sauce"
                  value={customizations.addOns}
                  onChange={(e) => setCustomizations({ ...customizations, addOns: e.target.value })}
                />
              </div>
              <div className="mt-2">
                <label>Spice Level: </label>
                <select
                  value={customizations.spiceLevel}
                  onChange={(e) => setCustomizations({ ...customizations, spiceLevel: e.target.value })}
                >
                  <option value="mild">Mild</option>
                  <option value="medium">Medium</option>
                  <option value="spicy">Spicy</option>
                </select>
              </div>
            </div>

              {cartItems.map(item => (
                <Col xs={12} lg={6} key={item.id} className="mb-4">
                  <Card className="cart-item-card">
                    <Row noGutters>
                      <Col md={4}>
                        <Card.Img variant="top" src={item.image} alt={item.name} />
                      </Col>
                      <Col md={8}>
                        <Card.Body>
                          <Card.Title>{item.name}</Card.Title>
                          <Card.Text>{item.description}</Card.Text>
                          <Card.Text>Price: ${item.price}</Card.Text>
                          <div className="quantity-control">
                            <Button
                              variant="outline-secondary"
                              onClick={() => dispatch(decreaseQuantity(item.id))}
                            >
                              -
                            </Button>
                            <span className="quantity">{item.quantity}</span>
                            <Button
                              variant="outline-secondary"
                              onClick={() => dispatch(increaseQuantity(item.id))}
                            >
                              +
                            </Button>
                          </div>
                          <Button
                            variant="danger"
                            className="mt-2"
                            onClick={() => dispatch(removeFromCart(item.id))}
                          >
                            Remove
                          </Button>
                        </Card.Body>
                      </Col>
                    </Row>
                  </Card>
                </Col>
              ))}
            </Row>
            <div className="order-summary">
              <h3>Total Amount: ${totalAmount.toFixed(2)}</h3>
              <Button variant="success" onClick={handleCheckout}>Proceed to Checkout</Button>
            </div>
          </>
        )}
      </Container>
      <Footer />
    </>
  );
}
