import { useState, useEffect } from 'react';
import API from '../../api/api';

export default function TicketAssign({ ticketId }) {
  const [agents, setAgents] = useState([]);
  const [assignedAgent, setAssignedAgent] = useState('');

  useEffect(() => {
    const fetchAgents = async () => {
      const res = await API.get('/users?role=agent');
      setAgents(res.data);
    };
    fetchAgents();
  }, []);

  const handleAssign = async () => {
    await API.put(`/tickets/${ticketId}/assign`, { agentId: assignedAgent });
    alert('Ticket assigned!');
  };

  return (
    <div className="mt-4">
      <select
        value={assignedAgent}
        onChange={(e) => setAssignedAgent(e.target.value)}
        className="p-2 border rounded mr-2"
      >
        <option value="">Select Agent</option>
        {agents.map(agent => (
          <option key={agent._id} value={agent._id}>{agent.name}</option>
        ))}
      </select>
      <button
        onClick={handleAssign}
        className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition"
      >
        Assign
      </button>
    </div>
  );
}
