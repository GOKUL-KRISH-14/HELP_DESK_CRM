import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../../api/api';

export default function TicketDetails() {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);

  useEffect(() => {
    const fetchTicket = async () => {
      const res = await API.get(`/tickets/${id}`);
      setTicket(res.data);
    };
    fetchTicket();
  }, [id]);

  if (!ticket) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">{ticket.title}</h2>
      <p className="mb-2"><strong>Description:</strong> {ticket.description}</p>
      <p><strong>Status:</strong> {ticket.status}</p>
    </div>
  );
}
