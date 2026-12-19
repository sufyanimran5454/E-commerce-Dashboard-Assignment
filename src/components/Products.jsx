import { useState } from "react";
import ProductForm from "./ProductForm.jsx";

export default function Products({ products, setProducts }) {
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
  return <section className="panel">
    <div className="panel-heading"><div><h2>Products</h2><p>Manage your store inventory</p></div>
      <button className="primary-btn" onClick={() => setShowForm(!showForm)}>＋ Add product</button></div>
    {showForm && <ProductForm onAdd={p => setProducts([...products, p])} onCancel={() => setShowForm(false)} />}
    <input className="search-input" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} />
    <div className="table-wrap"><table><thead><tr><th>PRODUCT</th><th>CATEGORY</th><th>PRICE</th><th>STOCK</th><th>ACTION</th></tr></thead>
      <tbody>{filtered.map(p => <tr key={p.id}><td><strong>{p.name}</strong></td><td>{p.category}</td><td>${p.price.toFixed(2)}</td>
        <td><span className={p.stock < 10 ? "stock-low" : "stock-good"}>{p.stock} units</span></td>
        <td><button className="delete-btn" onClick={() => setProducts(products.filter(item => item.id !== p.id))}>Delete</button></td></tr>)}</tbody>
    </table></div>
    {filtered.length === 0 && <p className="empty">No products found.</p>}
  </section>;
}