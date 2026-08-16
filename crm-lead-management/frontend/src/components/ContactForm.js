import React, { useState } from "react";
import api from "../api/client";

const emptyContact = {
  name: "",
  email: "",
  phone: "",
  company: "",
  designation: "",
  tags: "",
};

export default function ContactForm({ contact, onSaved, onCancel }) {
  const [form, setForm] = useState(
    contact ? { ...contact, tags: (contact.tags || []).join(", ") } : emptyContact
  );
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const payload = {
      ...form,
      tags: form.tags ? form.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
    };
    try {
      if (contact && contact._id) {
        await api.put(`/contacts/${contact._id}`, payload);
      } else {
        await api.post("/contacts", payload);
      }
      onSaved();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save contact");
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
        <input name="designation" placeholder="Designation" value={form.designation} onChange={handleChange} />
        <input name="tags" placeholder="Tags (comma separated)" value={form.tags} onChange={handleChange} />
      </div>
      <div className="form-actions">
        <button type="submit" className="btn primary">{contact ? "Update Contact" : "Create Contact"}</button>
        <button type="button" className="btn" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
