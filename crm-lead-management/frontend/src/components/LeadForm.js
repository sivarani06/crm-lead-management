import React, { useState } from "react";
import api from "../api/client";

const STAGES = ["New", "Contacted", "Qualified", "Proposal Sent", "Negotiation", "Won", "Lost"];
const SOURCES = ["Website", "Referral", "Cold Call", "Social Media", "Event", "Other"];

const emptyLead = {
  name: "",
  email: "",
  phone: "",
  company: "",
  source: "Website",
  dealStage: "New",
  dealValue: 0,
  notes: "",
  assignedTo: "",
};

export default function LeadForm({ lead, onSaved, onCancel }) {
  const [form, setForm] = useState(lead || emptyLead);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === "dealValue" ? Number(value) : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (lead && lead._id) {
        await api.put(`/leads/${lead._id}`, form);
      } else {
        await api.post("/leads", form);
      }
      onSaved();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save lead");
    }
  };

  return (
    <form className="entity-form" onSubmit={handleSubmit}>
      {error && <div className="error">{error}</div>}
      <div className="form-grid">
        <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
        <input name="company" placeholder="Company" value={form.company} onChange={handleChange} />
        <select name="source" value={form.source} onChange={handleChange}>
          {SOURCES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select name="dealStage" value={form.dealStage} onChange={handleChange}>
          {STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <input name="dealValue" type="number" placeholder="Deal Value ($)" value={form.dealValue} onChange={handleChange} />
        <input name="assignedTo" placeholder="Assigned To" value={form.assignedTo} onChange={handleChange} />
      </div>
      <textarea name="notes" placeholder="Notes" value={form.notes} onChange={handleChange} rows={3} />
      <div className="form-actions">
        <button type="submit" className="btn primary">{lead ? "Update Lead" : "Create Lead"}</button>
        <button type="button" className="btn" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
