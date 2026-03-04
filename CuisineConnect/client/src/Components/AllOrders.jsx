import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import NavbarTop from '../ReusableComponents/NavbarTop';
import { Container, Row, Col, Card, Spinner, Modal, Button } from 'react-bootstrap';
import Footer from '../ReusableComponents/FooterComp';


export default function AllOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true); // Loading state

  const [showModal, setShowModal] = useState(false);
  const [reviewText, setReviewText] = useState('');
  const [rating, setRating] = useState(0);
  const [reviewedOrderId, setReviewedOrderId] = useState(null); // Track the order being reviewed

  const handleShowModal = (orderId) => {
    setReviewedOrderId(orderId);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setReviewText('');
    setRating(0);
  };

  const handleReviewSubmit = async () => {
    if (rating < 1 || rating > 5 || !reviewText) {
      alert("Please provide a rating (1-5) and a review.");
      return;
    }

    try {
      const reviewData = {
        rating,
        reviewText,
      };
      await axios.post(`https://cc-server-2nnj.onrender.com/api/orders/${reviewedOrderId}/review`, reviewData);
      alert('Review submitted successfully!');
      handleCloseModal(); // Close the modal after submission
    } catch (error) {
      console.error('Error submitting review:', error);
      alert('Failed to submit review');
    }
  };


  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get(`https://cc-server-2nnj.onrender.com/api/orders/all/${localStorage.getItem('email')}`);
        setOrders(response.data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false); // Set loading to false after fetching
      }
    };
    fetchOrders();
  }, []);

  return (
    <>
      <NavbarTop />
      <Container className="all-orders-page">
        <h2 className="text-center mb-4">Your Orders</h2>
        {loading ? (
          <div className="text-center">
            <Spinner animation="border" />
          </div>
        ) : orders.length === 0 ? (
          <p className="empty-orders text-center">You haven't placed any orders yet.</p>
        ) : (
          <Row>
            {orders.map(order => (
              <Col xs={12} lg={6} key={order._id} className="mb-4">
                <Card className="order-card">
                  <Card.Body>
                    <Card.Title className="order-title">Order ID: {order._id}</Card.Title>
                    <Card.Text className="order-date">Order Date: {new Date(order.orderDate).toLocaleDateString()}</Card.Text>
                    <Card.Text className="order-status" style={{ color: order.status === 'Completed' ? 'green' : order.status === 'Cancelled' ? 'red' : 'blue' }}>
                      Status: {order.status}
                    </Card.Text>
                    <Card.Text className="order-total">Total Amount: ${order.totalAmount.toFixed(2)}</Card.Text>
                    <Card.Text className="order-type">Order Type: {order.orderType}</Card.Text>
                    <Card.Text className="order-addons">Addons: {order.customizations.addOns}</Card.Text>
                    <Card.Text className="order-spice-level">Spice Level: {order.customizations.spiceLevel}</Card.Text>
                    <h5 className="order-items-title">Items:</h5>
                    <ul className="order-items">
                      {order.items.map(item => (
                        <li key={item.name}>
                          {item.quantity}x {item.name} (${(item.price * item.quantity).toFixed(2)})
                        </li>
                      ))}
                    </ul>
                    <Button
                      variant="primary"
                      className="mt-3"
                      onClick={() => handleShowModal(order._id)}
                    >
                      Leave a Review
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>
  
      {/* Review Modal */}
      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>Leave a Review</Modal.Title>
        </Modal.Header>
        <Modal.Body>
           <div className="form-group">
            <label>Rating (1-5):</label>
            <input
              type="number"
              min="1"
              max="5"
              value={rating}
              onChange={(e) => setRating(parseInt(e.target.value))}
              className="form-control mb-2"
            />
          </div>
          <div className="form-group">
            <label>Review:</label>
            <textarea
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              className="form-control"
              placeholder="Write your review here..."
            />
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleReviewSubmit}>
            Submit Review
          </Button>
        </Modal.Footer>
      </Modal>
  
      <Footer />
    </>
  );
}
