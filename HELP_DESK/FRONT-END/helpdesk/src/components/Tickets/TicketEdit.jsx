import { useEffect, useState } from 'react';
import API from '../../api/api';
import { useNavigate, useParams } from 'react-router-dom';

export default function TicketEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [status, setStatus] = useState('Open');
  const [error, setError] = useState('');

  // Fetch ticket data
  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const res = await API.get(`/tickets/${id}`);
        setTitle(res.data.title);
        setDescription(res.data.description);
        setPriority(res.data.priority);
        setStatus(res.data.status);
      } catch (err) {
        setError('Error fetching ticket');
      }
    };
    fetchTicket();
  }, [id]);

  // Update ticket
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/tickets/${id}`, { title, description, priority, status });
      navigate('/dashboard'); // or ticket list
    } catch (err) {
      setError(err.response?.data?.message || 'Error updating ticket');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">Edit Ticket</h2>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="p-2 border rounded"
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="p-2 border rounded"
          required
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Urgent">Urgent</option>
        </select>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>
        <button className="bg-indigo-500 text-white py-2 rounded hover:bg-indigo-600 transition">
          Update Ticket
        </button>
      </form>
    </div>
  );
}
