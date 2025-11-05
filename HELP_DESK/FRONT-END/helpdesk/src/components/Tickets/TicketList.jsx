import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/api';

export default function TicketList() {
  const navigate = useNavigate();
  const [tickets, setTickets] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetchTickets();
  }, [search, status]);

  const fetchTickets = async () => {
    try {
      const query = new URLSearchParams();
      if (search) query.append('search', search);
      if (status) query.append('status', status);

      const res = await API.get(`/tickets?${query.toString()}`);
      setTickets(res.data);
    } catch (err) {
      console.error('Error fetching tickets:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this ticket?')) {
      try {
        await API.delete(`/tickets/${id}`);
        fetchTickets();
      } catch (err) {
        console.error('Error deleting ticket:', err);
      }
    }
  };

  const handleEdit = (id) => {
    navigate(`/tickets/edit/${id}`);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Open': return 'bg-red-100 text-red-700';
      case 'In Progress': return 'bg-yellow-100 text-yellow-700';
      case 'Resolved': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'Low': return 'bg-blue-100 text-blue-700';
      case 'Medium': return 'bg-indigo-100 text-indigo-700';
      case 'High': return 'bg-orange-100 text-orange-700';
      case 'Urgent': return 'bg-red-200 text-red-800';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6 text-indigo-600">Tickets</h2>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <input
            type="text"
            placeholder="Search by title or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border-2 border-indigo-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200 rounded-lg px-4 py-2 w-full sm:w-64 placeholder-gray-400 shadow-sm transition"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border-2 border-indigo-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200 rounded-lg px-4 py-2 shadow-sm transition"
          >
            <option value="">All Status</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>

        <button
          onClick={() => { setSearch(''); setStatus(''); }}
          className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg shadow-md transition"
        >
          Clear
        </button>
      </div>

      {/* Ticket Table */}
      <div className="overflow-x-auto">
        <table className="w-full table-auto border border-gray-200 rounded-lg">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="border px-4 py-2">Title</th>
              <th className="border px-4 py-2">Description</th>
              <th className="border px-4 py-2 text-center">Priority</th>
              <th className="border px-4 py-2 text-center">Status</th>
              <th className="border px-4 py-2 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <tr key={ticket._id} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{ticket.title}</td>
                <td className="border px-4 py-2">{ticket.description}</td>
                <td className="border px-4 py-2 text-center">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getPriorityBadge(ticket.priority)}`}>
                    {ticket.priority}
                  </span>
                </td>
                <td className="border px-4 py-2 text-center">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusBadge(ticket.status)}`}>
                    {ticket.status}
                  </span>
                </td>
                <td className="border px-4 py-2 text-center flex justify-center gap-2">
                  <button
                    onClick={() => handleEdit(ticket._id)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(ticket._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {tickets.length === 0 && (
        <p className="text-gray-500 text-center mt-4">No tickets found.</p>
      )}
    </div>
  );
}
