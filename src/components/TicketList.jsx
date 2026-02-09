import { useEffect, useState } from "react";
import api from "../api/axios";
import TicketUpdate from "./TicketUpdate";

export default function TicketList() {
  const [tickets, setTickets] = useState([]);
  const [editTicket, setEditTicket] = useState(null);

  useEffect(() => {
    const fetchTickets = async () => {
      const res = await api.get("/tickets");
      setTickets(res.data);
    };

    fetchTickets();
  }, []);

  const deleteTicket = async (id) => {
    if (!window.confirm("Delete this ticket?")) return;
    await api.delete(`/tickets/${id}`);

    // reload after delete
    const res = await api.get("/tickets");
    setTickets(res.data);
  };

  return (
    <div className="container">
      <div className="card" style={{ width: "95%" }}>
        <h2>🎫 Ticket List</h2>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer Name</th>
              <th>Category</th>
              <th>Status</th>
              <th>Created Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {tickets.length === 0 && (
              <tr>
                <td colSpan="6" style={{ textAlign: "center" }}>
                  No tickets found
                </td>
              </tr>
            )}

            {tickets.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.customerName}</td>
                <td>{t.category}</td>
                <td className={`status ${t.status.replace(" ", "")}`}>
                  {t.status}
                </td>
                <td>{new Date(t.createdAt).toLocaleDateString()}</td>
                <td>
                  <button
                    className="btn small"
                    onClick={() => setEditTicket(t)}
                  >
                    Update
                  </button>

                  <button
                    className="btn small danger"
                    onClick={() => deleteTicket(t.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {editTicket && (
          <TicketUpdate
            ticket={editTicket}
            refresh={() => window.location.reload()}
            close={() => setEditTicket(null)}
          />
        )}
      </div>
    </div>
  );
}
