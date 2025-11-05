// Import the Ticket model
const Ticket = require('../models/Ticket');


// CREATE A NEW TICKET 
exports.createTicket = async (req, res) => {
  try {
    console.log('Received data:', req.body);

    // Extract fields from the request body
    const { title, description, priority } = req.body;

    // Create a new ticket instance
    const newTicket = new Ticket({ title, description, priority });

    // Save the new ticket to the database
    const saved = await newTicket.save();

    console.log('Ticket saved:', saved);

    // Send success response
    res.status(201).json(saved);
  } catch (error) {
    console.error('Error creating ticket:', error);

    // Send server error response
    res.status(500).json({
      message: 'Internal Server Error',
      error: error.message
    });
  }
};


// DELETE TICKET
exports.deleteTicket = async (req, res) => {
  try {
    // Find ticket by ID
    const ticket = await Ticket.findById(req.params.id);

    // If no ticket found
    if (!ticket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }

    // Delete the ticket
    await ticket.deleteOne();

    // Send success response
    res.status(200).json({ message: 'Ticket deleted successfully' });
  } catch (error) {
    console.error('Error deleting ticket:', error);

    // Send server error response
    res.status(500).json({ message: 'Server Error' });
  }
};


// GET ALL TICKETS (SEARCH & FILTER)
exports.getAllTickets = async (req, res) => {
  try {
    // Extract search and status query params
    const { search, status } = req.query;
    let query = {};

    // If search keyword provided, match title or description
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // If status filter provided
    if (status) {
      query.status = status;
    }

    // Fetch matching tickets
    const tickets = await Ticket.find(query);

    // Send all matching tickets
    res.status(200).json(tickets);
  } catch (error) {
    console.error('Error fetching tickets:', error);

    // Send server error response
    res.status(500).json({ message: 'Server error' });
  }
};


// GET TICKET BY ID 
exports.getTicketById = async (req, res) => {
  try {
    // Find ticket by ID
    const ticket = await Ticket.findById(req.params.id);

    // If not found, return 404
    if (!ticket)
      return res.status(404).json({ message: 'Ticket not found' });

    // Send ticket details
    res.status(200).json(ticket);
  } catch (error) {
    // Handle any server errors
    res.status(500).json({ message: 'Server error' });
  }
};


// UPDATE TICKET
exports.updateTicket = async (req, res) => {
  try {
    // Update ticket with new data and return updated document
    const updatedTicket = await Ticket.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    // If ticket not found
    if (!updatedTicket)
      return res.status(404).json({ message: 'Ticket not found' });

    // Send updated ticket
    res.status(200).json(updatedTicket);
  } catch (error) {
    // Handle errors
    res.status(500).json({ message: 'Server error' });
  }
};


// DELETE TICKET
exports.deleteTicket = async (req, res) => {
  try {
    // Delete ticket directly by ID
    const ticket = await Ticket.findByIdAndDelete(req.params.id);

    // If no ticket found
    if (!ticket)
      return res.status(404).json({ message: 'Ticket not found' });

    // Send success response
    res.status(200).json({ message: 'Ticket deleted successfully' });
  } catch (error) {
    // Handle server errors
    res.status(500).json({ message: 'Server error' });
  }
};
