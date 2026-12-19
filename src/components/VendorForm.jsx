import { useState } from "react";

export default function VendorForm({ onAdd, onCancel }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  function submit(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    onAdd({ id: Date.now(), name, email, products: 0 });
    onCancel();
  }
  return <form className="inline-form" onSubmit={submit}>
    <input placeholder="Vendor name" value={name} onChange={e => setName(e.target.value)} required />
    <input type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} required />
    <button className="primary-btn">Add vendor</button>
    <button type="button" className="plain-btn" onClick={onCancel}>Cancel</button>
  </form>;
}