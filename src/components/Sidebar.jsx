const links = [
  { name: "Overview", icon: "▦" },
  { name: "Products", icon: "□" },
  { name: "Orders", icon: "⇄" },
  { name: "Vendors", icon: "♙" }
];

export default function Sidebar({ page, setPage, onLogout }) {
  return (
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark">S</span> ShopBoard</div>
      <p className="nav-label">MENU</p>
      <nav>
        {links.map(link => <button key={link.name} className={`nav-link ${page === link.name ? "active" : ""}`}
          onClick={() => setPage(link.name)}><span>{link.icon}</span>{link.name}</button>)}
      </nav>
      <div className="sidebar-bottom">
        <div className="help-card"><strong>Need help?</strong><small>Manage your store with ease.</small></div>
        <button className="nav-link logout" onClick={onLogout}>↪ Log out</button>
      </div>
    </aside>
  );
}