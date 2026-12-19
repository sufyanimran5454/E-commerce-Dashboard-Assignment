import { useState } from "react";
import VendorForm from "./VendorForm.jsx";

export default function Vendors({ vendors, setVendors }) {
  const [showForm, setShowForm] = useState(false);
  return <section className="panel"><div className="panel-heading"><div><h2>Vendors</h2><p>Keep track of your suppliers</p></div>
    <button className="primary-btn" onClick={() => setShowForm(!showForm)}>＋ Add vendor</button></div>
    {showForm && <VendorForm onAdd={v => setVendors([...vendors, v])} onCancel={() => setShowForm(false)} />}
    <div className="vendor-grid">{vendors.map(v => <article className="vendor-card" key={v.id}>
      <div className="vendor-avatar">{v.name.charAt(0)}</div><h3>{v.name}</h3><p>{v.email}</p>
      <div className="vendor-meta"><span>{v.products} products</span><button className="delete-btn" onClick={() => setVendors(vendors.filter(x => x.id !== v.id))}>Remove</button></div>
    </article>)}</div>
    {vendors.length === 0 && <p className="empty">No vendors added yet.</p>}
  </section>;
}