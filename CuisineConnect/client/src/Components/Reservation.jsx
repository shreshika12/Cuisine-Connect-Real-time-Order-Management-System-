import React, { useState, useEffect } from 'react';
import { Nav } from 'react-bootstrap';
import NavbarTop from '../ReusableComponents/NavbarTop';
import axios from 'axios'; // Import axios for API calls
import Footer from '../ReusableComponents/FooterComp';

export default function Reservation() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    people: '',
    date: '',
    time: ''
  });
  
  const [reservations, setReservations] = useState([]); // State for storing reservations

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Post new reservation to the API
      await axios.post('https://cc-server-2nnj.onrender.com/api/reservations', formData);
      fetchReservations(); // Fetch updated reservations
      setFormData({ name: '', phone: '', people: '', date: '', time: '' }); // Reset form
    } catch (error) {
      console.error('Error creating reservation:', error);
    }
  };

  // Fetch reservations when the component mounts
  const fetchReservations = async () => {
    try {
      const response = await axios.get('https://cc-server-2nnj.onrender.com/api/reservations');
      setReservations(response.data); // Set fetched reservations
    } catch (error) {
      console.error('Error fetching reservations:', error);
    }
  };

  useEffect(() => {
    fetchReservations(); // Call fetchReservations on mount
  }, []);

  return (
    <>
      <NavbarTop />
      <div className="reserve-table-container">
        <h2>Reserve a Table</h2>
        <form onSubmit={handleSubmit} className="reserve-form">
          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Your Name"
            />
          </div>
          <div className="form-group">
            <label>Phone Number:</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="Your Phone Number"
            />
          </div>
          <div className="form-group">
            <label>How many people:</label>
            <input
              type="number"
              name="people"
              value={formData.people}
              onChange={handleChange}
              required
              min="1"
              max="20"
              placeholder="Number of People"
            />
          </div>
          <div className="form-group">
            <label>Date:</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Time:</label>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="reserve-button">Reserve Now</button>
        </form>
        
        {/* Display previous reservations */}
        <h3>Your Previous Reservations</h3>
        <ul className="reservations-list">
          {reservations.length === 0 ? (
            <li>No reservations found.</li>
          ) : (
            reservations.map((reservation) => (
              <li key={reservation._id}>
                {reservation.name} - {reservation.people} people on {reservation.date} at {reservation.time}
                {' '}
                <span style={{ color: reservation.status === 'Confirmed' ? 'green' : reservation.status === 'Cancelled' ? 'red' : 'blue' }}>
                  ({reservation.status})
                </span>
              </li>
            ))
          )}
        </ul>
      </div>
      <Footer />
    </>
  );
}
