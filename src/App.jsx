import { useEffect, useState } from "react";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Header from "./components/Header.jsx";

const starterProducts = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: 49.99, stock: 28 },
  { id: 2, name: "Smart Watch", category: "Accessories", price: 79.00, stock: 14 },
  { id: 3, name: "Everyday Backpack", category: "Fashion", price: 35.50, stock: 42 },
  { id: 4, name: "Desk Lamp", category: "Home", price: 24.99, stock: 9 }
];
const starterVendors = [
  { id: 1, name: "Nova Supplies", email: "hello@novasupplies.com", products: 12 },
  { id: 2, name: "City Wholesale", email: "sales@citywholesale.com", products: 8 }
];
const starterOrders = [
  { id: "#ORD-1042", customer: "Ayesha Khan", date: "Dec 17, 2026", total: 129.00, status: "Completed" },
  { id: "#ORD-1041", customer: "Ali Raza", date: "Dec 17, 2026", total: 49.99, status: "Pending" },
  { id: "#ORD-1040", customer: "Sara Ahmed", date: "Dec 16, 2026", total: 84.50, status: "Processing" },
  { id: "#ORD-1039", customer: "Hamza Noor", date: "Dec 15, 2026", total: 35.50, status: "Completed" }
];

function readStore(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

export default function App() {
  const [user, setUser] = useState(() => readStore("shopboard-user", null));
  const [page, setPage] = useState("Overview");
  const [products, setProducts] = useState(() => readStore("shopboard-products", starterProducts));
  const [vendors, setVendors] = useState(() => readStore("shopboard-vendors", starterVendors));
  const [orders] = useState(() => readStore("shopboard-orders", starterOrders));

  useEffect(() => localStorage.setItem("shopboard-user", JSON.stringify(user)), [user]);
  useEffect(() => localStorage.setItem("shopboard-products", JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem("shopboard-vendors", JSON.stringify(vendors)), [vendors]);

  if (!user) return <Login onLogin={setUser} />;

  return (
    <div className="app-shell">
      <Sidebar page={page} setPage={setPage} onLogout={() => setUser(null)} />
      <main className="main-area">
        <Header page={page} user={user} />
        <Dashboard page={page} products={products} setProducts={setProducts}
          vendors={vendors} setVendors={setVendors} orders={orders} />
      </main>
    </div>
  );
}