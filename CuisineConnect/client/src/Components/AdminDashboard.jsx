import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Card, Button, Table, Modal,Dropdown } from 'react-bootstrap';
import NavbarTop from '../ReusableComponents/NavbarTop';
import Footer from '../ReusableComponents/FooterComp';

export default function AdminDashboard() {
  const [reservations, setReservations] = useState([]);
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [orderAlgo, setOrderAlgo] = useState('priority');
  const [reservationAlgo, setReservationAlgo] = useState('fifo');

  const handleViewDetails = (order) => {
    setSelectedOrder(order);
    setShowDetailsModal(true);
  };
  
  const handleCloseDetails = () => {
    setShowDetailsModal(false);
    setSelectedOrder(null);
  };

  const handleOrderAlgorithmChange = (algorithm) => {
    setOrderAlgo(algorithm);
  };
  
  const handleReservationAlgorithmChange = (algorithm) => {
    setReservationAlgo(algorithm);
  };

  const updateOrderStatus = async (id, status) => {
    try {
      await axios.put(`https://cc-server-2nnj.onrender.com/api/orders/${id}/status`, { status });
      fetchOrders(); // Refresh orders after update
    } catch (error) {
      console.error('Error updating order status:', error);
    }
  };
  
  
  useEffect(() => {
    fetchReservations();
    fetchOrders();
  }, []);

    useEffect(() => {
    fetchOrders();
  }, [orderAlgo]);
  
  useEffect(() => {
    fetchReservations();
  }, [reservationAlgo]);

  const fetchReservations = async () => {
    try {
      const response = await axios.get(`https://cc-server-2nnj.onrender.com/api/reservations?algorithm=${reservationAlgo}`);
      setReservations(response.data);
    } catch (error) {
      console.error('Error fetching reservations:', error);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await axios.get(`https://cc-server-2nnj.onrender.com/api/orders?algorithm=${orderAlgo}`);
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  const updateReservationStatus = async (id, status) => {
    try {
      await axios.put(`https://cc-server-2nnj.onrender.com/api/reservations/${id}/status`, { status });
      fetchReservations(); // Refresh reservations after update
    } catch (error) {
      console.error('Error updating reservation status:', error);
    }
  };

  return (
    <>
      <NavbarTop />
      <Container className="admin-dashboard">
        <h2>Admin Dashboard</h2>

         <Row className="mb-4">
          {/* Scheduling Algorithm for Reservations */}
          <Col>
            <h5>Select Scheduling Algorithm for Reservations</h5>
            <Dropdown onSelect={handleReservationAlgorithmChange}>
              <Dropdown.Toggle variant="primary">
                {reservationAlgo.toUpperCase()}
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item eventKey="fifo">FIFO</Dropdown.Item>
                <Dropdown.Item eventKey="lifo">LIFO</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
            
            {/* information */}
            <div className="mt-3">
                <p>
                  {reservationAlgo === 'fifo' ? (
                    <span>
                      FIFO (First-In-First-Out) is a scheduling algorithm that ensures that the first reservation
                      made is the first one to be processed.
                    </span>
                  ) : (
                    <span>
                      LIFO (Last-In-First-Out) is a scheduling algorithm that ensures that the last reservation
                      made is the first one to be processed.
                    </span>
                  )}
                </p>
             </div>
          </Col>

          {/* Scheduling Algorithm for Orders */}
          <Col>
            <h5>Select Scheduling Algorithm for Orders</h5>
            <Dropdown onSelect={handleOrderAlgorithmChange}>
              <Dropdown.Toggle variant="primary">
                {orderAlgo.toUpperCase()}
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item eventKey="priority">Priority</Dropdown.Item>
                <Dropdown.Item eventKey="sjf">SJF</Dropdown.Item>
                <Dropdown.Item eventKey="round-robin">Round Robin</Dropdown.Item>
                <Dropdown.Item eventKey="fifo">FIFO</Dropdown.Item>
                <Dropdown.Item eventKey="lifo">LIFO</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>

            {/* information */}
            <div className="mt-3">
              <p>
                {orderAlgo === 'priority' ? (
                  <span>
                    Priority scheduling by effective completion time (earlier completion times prioritized).
                  </span>
                ) : (
                  <span>
                    {orderAlgo === 'sjf' ? (
                      <span>SJF: orders with shorter processing times are prioritized.</span>
                    ) : (
                      <span>
                        {orderAlgo === 'round-robin' ? (
                          <span>Simulate round-robin: group orders by userid and then by orderdate within each group.</span>
                        ) : (
                          <span>{orderAlgo === 'fifo' ? <span>FIFO: orders with earlier order dates are prioritized.</span> : <span>LIFO: orders with later order dates are prioritized.</span>}</span>
                        )}
                      </span>
                    )}
                  </span>
                )}
              </p>
            </div>
          </Col>
        </Row>
        
        {/* Reservation Management */}
        <section className="reservation-management">
          <h3>Reservations</h3>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>People</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((reservation) => {
                // color based on status
                const statusColor = reservation.status === 'Pending' ? 'hsl(40, 100%, 80%)' : reservation.status === 'Confirmed' ? 'hsl(120, 100%, 80%)' : 'hsl(0, 100%, 80%)';
                return <tr key={reservation._id}>
                  <td>{reservation.name}</td>
                  <td>{reservation.phone}</td>
                  <td>{reservation.people}</td>
                  <td>{reservation.date}</td>
                  <td>{reservation.time}</td>
                  <td><span style={{ backgroundColor: statusColor }}>{reservation.status}</span></td>
                  <td>
                    <Button variant="success" onClick={() => updateReservationStatus(reservation._id, 'Confirmed')}>Confirm</Button>{' '}
                    <Button variant="danger" onClick={() => updateReservationStatus(reservation._id, 'Cancelled')}>Cancel</Button>{' '}
                    <Button variant="warning" onClick={() => updateReservationStatus(reservation._id, 'Pending')}>Set to Pending</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </section>

        {/* Order Management */}
        <section className="order-management">
          <h3>Orders</h3>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Items</th>
                <th>Total Amount</th>
                <th>Type</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
            {orders.map((order) => {
                // color based on status
                const statusColor = order.status === 'Preparing' ? 'hsl(40, 100%, 80%)' : order.status === 'Completed' ? 'hsl(120, 100%, 80%)' : 'hsl(0, 100%, 80%)';
                return <tr key={order._id}>
                <td>{order._id}</td>
                <td>
                    <ul>
                    {order.items.map(item => (
                        <li key={item.name}>{item.quantity}x {item.name}</li>
                    ))}
                    </ul>
                </td>
                <td>${order.totalAmount.toFixed(2)}</td>
                <td>{order.orderType}</td>
                <td><span style={{ backgroundColor: statusColor }}>{order.status}</span></td>
                <td>
                    <Button variant="info" onClick={() => handleViewDetails(order)}>View Details</Button>{' '}
                    <Button variant="warning" onClick={() => updateOrderStatus(order._id, 'Preparing')}>Set to Preparing</Button>{' '}
                    <Button variant="success" onClick={() => updateOrderStatus(order._id, 'Completed')}>Set to Completed</Button>
                </td>
                </tr>
            })}
            </tbody>
          </Table>
          <Modal show={showDetailsModal} onHide={handleCloseDetails}>
            <Modal.Header closeButton>
                <Modal.Title>Order Details</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                {selectedOrder && (
                <>
                    <h5>Order ID: {selectedOrder._id}</h5>
                    <h6>
                      Date: {new Date(selectedOrder.orderDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: 'numeric',
                        minute: 'numeric'
                      })}
                    </h6>
                    <h6>Items:</h6>
                    <ul>
                    {selectedOrder.items.map(item => (
                        <li key={item.name}>{item.quantity}x {item.name}</li>
                    ))}
                    </ul>
                    <p><strong>Total Amount:</strong> ${selectedOrder.totalAmount.toFixed(2)}</p>
                    <p><strong>Order Type:</strong> {selectedOrder.orderType}</p>
                    <p><strong>Status:</strong> {selectedOrder.status}</p>
                </>
                )}
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={handleCloseDetails}>
                Close
                </Button>
            </Modal.Footer>
            </Modal>
        </section>
      </Container>
      <Footer />
    </>
  );
}
