import { useState } from "react";
import api from "../api/axios";

export default function TicketUpdate({ ticket, refresh, close }) {
  const [status, setStatus] = useState(ticket.status);

  const save = async () => {
    await api.put(`/tickets/${ticket.id}`, { status });
    refresh();
    close();
  };

  return (
    <div className="modal">
      <div className="card">
        <h2>Update Status</h2>

        <select value={status} onChange={e=>setStatus(e.target.value)}>
          <option>Open</option>
          <option>In Progress</option>
          <option>Closed</option>
        </select>

        <button onClick={save}>Save</button>
        <button onClick={close}>Cancel</button>
      </div>
    </div>
  );
}
