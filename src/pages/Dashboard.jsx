import StatCard from "../components/StatCard.jsx";
import Products from "../components/Products.jsx";
import Vendors from "../components/Vendors.jsx";
import Orders from "../components/Orders.jsx";

export default function Dashboard({ page, products, setProducts, vendors, setVendors, orders }) {
  if (page === "Products") return <Products products={products} setProducts={setProducts} />;
  if (page === "Vendors") return <Vendors vendors={vendors} setVendors={setVendors} />;
  if (page === "Orders") return <Orders orders={orders} />;
  const revenue = orders.reduce((sum, order) => sum + order.total, 0);
  return <div className="dashboard-content">
    <div className="welcome-row"><div><h2>Good morning 👋</h2><p>Here is what's happening with your store today.</p></div>
      <span className="date-pill">● Store is active</span></div>
    <div className="stats-grid">
      <StatCard title="Total revenue" value={`$${revenue.toLocaleString("en-US", { minimumFractionDigits: 2 })}`} note="+12.8% from last month" icon="$" color="purple" />
      <StatCard title="Total orders" value={orders.length.toString()} note="+8.2% from last month" icon="▤" color="blue" />
      <StatCard title="Products" value={products.length.toString()} note="Listed in your store" icon="□" color="orange" />
      <StatCard title="Vendors" value={vendors.length.toString()} note="Active suppliers" icon="♙" color="green" />
    </div>
    <div className="overview-grid"><section className="panel"><div className="panel-heading"><div><h2>Recent orders</h2><p>Your latest customer activity</p></div>
      <button className="text-btn" onClick={() => window.dispatchEvent(new CustomEvent("navigate-orders"))}>View all →</button></div>
      <Orders orders={orders.slice(0, 4)} /></section>
      <section className="panel inventory-panel"><div className="panel-heading"><div><h2>Inventory overview</h2><p>Current stock levels</p></div></div>
        {products.slice(0, 5).map(p => <div className="inventory-item" key={p.id}><div><strong>{p.name}</strong><small>{p.category}</small></div>
          <span className={p.stock < 10 ? "stock-low" : "stock-good"}>{p.stock} in stock</span></div>)}
      </section></div>
  </div>;
}