const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');

// Route for creating a booking
router.post('/create', bookingController.createBooking);

// Route for fetching all bookings (THIS IS LIKELY LINE 6)
router.get('/all', bookingController.getAllBookings);
// Route to approve a booking (Notice the :id - this tells the server WHICH booking)
router.put('/approve/:id', bookingController.approveBooking);

// Route to delete a booking
router.delete('/:id', bookingController.deleteBooking);

module.exports = router;