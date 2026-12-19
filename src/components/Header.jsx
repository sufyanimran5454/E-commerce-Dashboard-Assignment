export default function Header({ page, user }) {
  return <header className="topbar">
    <div><div className="eyebrow">STORE MANAGEMENT</div><h1>{page}</h1></div>
    <div className="profile"><button className="notification" aria-label="Notifications">♧</button>
      <div className="avatar">{(user.name || "U").charAt(0).toUpperCase()}</div>
      <div><strong>{user.name}</strong><small>Store Admin</small></div>
    </div>
  </header>;
}