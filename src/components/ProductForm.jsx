import { useState } from "react";

export default function ProductForm({ onAdd, onCancel }) {
  const [form, setForm] = useState({ name: "", category: "Electronics", price: "", stock: "" });
  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  function submit(e) {
    e.preventDefault();
    if (!form.name.trim() || Number(form.price) <= 0 || Number(form.stock) < 0) return;
    onAdd({ ...form, id: Date.now(), price: Number(form.price), stock: Number(form.stock) });
    onCancel();
  }
  return <form className="inline-form" onSubmit={submit}>
    <input name="name" placeholder="Product name" value={form.name} onChange={change} required />
    <select name="category" value={form.category} onChange={change}>
      <option>Electronics</option><option>Accessories</option><option>Fashion</option><option>Home</option><option>Other</option>
    </select>
    <input name="price" type="number" min="0.01" step="0.01" placeholder="Price ($)" value={form.price} onChange={change} required />
    <input name="stock" type="number" min="0" placeholder="Stock" value={form.stock} onChange={change} required />
    <button className="primary-btn" type="submit">Save product</button>
    <button className="plain-btn" type="button" onClick={onCancel}>Cancel</button>
  </form>;
}