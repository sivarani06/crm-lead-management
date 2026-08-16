import React from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import LeadList from "./components/LeadList";
import ContactList from "./components/ContactList";
import PipelineDashboard from "./components/PipelineDashboard";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <header className="topbar">
          <h1>CRM Lead & Contact Management</h1>
          <nav>
            <NavLink to="/" end>Dashboard</NavLink>
            <NavLink to="/leads">Leads</NavLink>
            <NavLink to="/contacts">Contacts</NavLink>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<PipelineDashboard />} />
            <Route path="/leads" element={<LeadList />} />
            <Route path="/contacts" element={<ContactList />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
