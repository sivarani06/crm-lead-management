import React, { useEffect, useState } from "react";
import api from "../api/client";
import ContactForm from "./ContactForm";

export default function ContactList() {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");
  const [editingContact, setEditingContact] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchContacts = async () => {
    const params = {};
    if (search) params.search = search;
    const res = await api.get("/contacts", { params });
    setContacts(res.data);
  };

  useEffect(() => {
    fetchContacts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this contact?")) return;
    await api.delete(`/contacts/${id}`);
    fetchContacts();
  };

  const handleEdit = (contact) => {
    setEditingContact(contact);
    setShowForm(true);
  };

  const handleAddNew = () => {
    setEditingContact(null);
    setShowForm(true);
  };

  const handleSaved = () => {
    setShowForm(false);
    setEditingContact(null);
    fetchContacts();
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <h2>Contacts</h2>
        <button className="btn primary" onClick={handleAddNew}>+ New Contact</button>
      </div>

      <div className="filters">
        <input
          placeholder="Search by name, email, company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {showForm && (
        <ContactForm contact={editingContact} onSaved={handleSaved} onCancel={() => setShowForm(false)} />
      )}

      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Company</th>
            <th>Designation</th>
            <th>Email</th>
            <th>Related Lead</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((c) => (
            <tr key={c._id}>
              <td>{c.name}</td>
              <td>{c.company}</td>
              <td>{c.designation}</td>
              <td>{c.email}</td>
              <td>{c.relatedLead?.name || "—"}</td>
              <td>
                <button className="btn small" onClick={() => handleEdit(c)}>Edit</button>
                <button className="btn small danger" onClick={() => handleDelete(c._id)}>Delete</button>
              </td>
            </tr>
          ))}
          {contacts.length === 0 && (
            <tr><td colSpan="6" className="empty">No contacts found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
