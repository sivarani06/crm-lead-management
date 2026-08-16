import React, { useEffect, useState } from "react";
import api from "../api/client";
import LeadForm from "./LeadForm";

const STAGES = ["New", "Contacted", "Qualified", "Proposal Sent", "Negotiation", "Won", "Lost"];

export default function LeadList() {
  const [leads, setLeads] = useState([]);
  const [stageFilter, setStageFilter] = useState("");
  const [search, setSearch] = useState("");
  const [editingLead, setEditingLead] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchLeads = async () => {
    const params = {};
    if (stageFilter) params.stage = stageFilter;
    if (search) params.search = search;
    const res = await api.get("/leads", { params });
    setLeads(res.data);
  };

  useEffect(() => {
    fetchLeads();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stageFilter, search]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this lead?")) return;
    await api.delete(`/leads/${id}`);
    fetchLeads();
  };

  const handleEdit = (lead) => {
    setEditingLead(lead);
    setShowForm(true);
  };

  const handleAddNew = () => {
    setEditingLead(null);
    setShowForm(true);
  };

  const handleSaved = () => {
    setShowForm(false);
    setEditingLead(null);
    fetchLeads();
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <h2>Leads</h2>
        <button className="btn primary" onClick={handleAddNew}>+ New Lead</button>
      </div>

      <div className="filters">
        <input
          placeholder="Search by name, email, company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={stageFilter} onChange={(e) => setStageFilter(e.target.value)}>
          <option value="">All Stages</option>
          {STAGES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {showForm && (
        <LeadForm lead={editingLead} onSaved={handleSaved} onCancel={() => setShowForm(false)} />
      )}

      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Company</th>
            <th>Stage</th>
            <th>Deal Value</th>
            <th>Source</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead._id}>
              <td>{lead.name}</td>
              <td>{lead.company}</td>
              <td><span className={`badge stage-${lead.dealStage.replace(/\s/g, "")}`}>{lead.dealStage}</span></td>
              <td>${lead.dealValue?.toLocaleString() || 0}</td>
              <td>{lead.source}</td>
              <td>
                <button className="btn small" onClick={() => handleEdit(lead)}>Edit</button>
                <button className="btn small danger" onClick={() => handleDelete(lead._id)}>Delete</button>
              </td>
            </tr>
          ))}
          {leads.length === 0 && (
            <tr><td colSpan="6" className="empty">No leads found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
