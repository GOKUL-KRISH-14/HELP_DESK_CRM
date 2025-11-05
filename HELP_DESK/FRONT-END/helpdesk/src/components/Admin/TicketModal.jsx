// src/components/Admin/TicketModal.jsx
import { useState } from 'react';

export default function TicketModal({ ticket, onClose, onUpdate }) {
  // ===================== STATE VARIABLES ===========================
  const [status, setStatus] = useState(ticket.status);              // Ticket status
  const [priority, setPriority] = useState(ticket.priority);        // Ticket priority
  const [adminMessage, setAdminMessage] = useState(ticket.adminMessage || ''); // Admin message to user

  // ===================== HANDLE FORM SUBMIT ========================
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    onUpdate(ticket._id, status, priority, adminMessage); // Call parent update function
  };

  // ===================== RENDER MODAL ==============================
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
        {/* Modal Title */}
        <h2 className="text-xl font-bold mb-4 text-indigo-600">Update Ticket</h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Status Select */}
          <select
            value={status}
            onChange={e => setStatus(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>

          {/* Priority Select */}
          <select
            value={priority}
            onChange={e => setPriority(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Urgent">Urgent</option>
          </select>

          {/* Admin Message Textarea */}
          <textarea
            value={adminMessage}
            onChange={e => setAdminMessage(e.target.value)}
            placeholder="Message to user..."
            className="border p-2 rounded"
          />

          {/* Buttons */}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
