import { Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import TicketForm from "./components/TicketForm";
import TicketList from "./components/TicketList";
import "./App.css";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/ticket" element={<TicketForm />} />
      <Route path="/tickets" element={<TicketList />} />
    </Routes>
  );
}
