import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaTicketAlt, FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";
import API from "../api/api";

export default function Dashboard() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch tickets on mount
  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await API.get("/tickets"); // fetch all tickets
        setTickets(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching tickets:", err);
        setLoading(false);
      }
    };
    fetchTickets();
  }, []);

  // Compute ticket counts
  const totalTickets = tickets.length;
  const openTickets = tickets.filter(t => t.status === "Open").length;
  const resolvedTickets = tickets.filter(t => t.status === "Resolved").length;

  if (loading) return <p className="p-6 text-center">Loading...</p>;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-indigo-600 mb-4 sm:mb-0">Dashboard</h1>
        <Link
          to="/tickets/create"
          className="flex items-center gap-2 bg-indigo-500 text-white px-5 py-2 rounded-xl shadow hover:bg-indigo-600 transition"
        >
          <FaTicketAlt /> Create Ticket
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-2xl transition duration-300 flex items-center gap-4">
          <FaTicketAlt className="text-indigo-500 text-4xl" />
          <div>
            <h3 className="text-xl font-bold">Total Tickets</h3>
            <p className="text-gray-600">{totalTickets}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-2xl transition duration-300 flex items-center gap-4">
          <FaExclamationTriangle className="text-yellow-500 text-4xl" />
          <div>
            <h3 className="text-xl font-bold">Open Tickets</h3>
            <p className="text-gray-600">{openTickets}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-2xl transition duration-300 flex items-center gap-4">
          <FaCheckCircle className="text-green-500 text-4xl" />
          <div>
            <h3 className="text-xl font-bold">Resolved Tickets</h3>
            <p className="text-gray-600">{resolvedTickets}</p>
          </div>
        </div>
      </div>

      {/* Ticket Table */}
      <div className="bg-white p-6 rounded-xl shadow">
        <TicketList tickets={tickets} /> {/* pass tickets to TicketList */}
      </div>
    </div>
  );
}
