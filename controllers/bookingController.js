const Booking = require('../models/Booking');

// 1. Create a new booking (Dynamic, from the frontend form)
exports.createBooking = async (req, res) => {
  try {
    const { customerName, cuisine, guestCount } = req.body;

    const newBooking = new Booking({
      customerName: customerName,
      cuisine: cuisine,
      guestCount: guestCount
    });

    await newBooking.save();
    res.json({ success: true, message: "Success! Real booking saved to database." });
    
  } catch (error) {
    res.status(500).json({ error: "Failed to save booking" });
  }
};

// 2. Fetch all bookings from the database (For the Admin Dashboard)
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json({ success: true, data: bookings });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
};
// 3. Approve a booking (Update)
exports.approveBooking = async (req, res) => {
  try {
    // Find the booking by its unique ID and change status to 'Approved'
    const updatedBooking = await Booking.findByIdAndUpdate(
      req.params.id, 
      { status: 'Approved' }, 
      { new: true }
    );
    res.json({ success: true, data: updatedBooking });
  } catch (error) {
    res.status(500).json({ error: "Failed to update status" });
  }
};

// 4. Delete a booking (Delete)
exports.deleteBooking = async (req, res) => {
  try {
    // Find by ID and destroy it
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Booking erased completely." });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete booking" });
  }
};