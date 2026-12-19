export default function Orders({ orders }) {
  return <section className="panel"><div className="panel-heading"><div><h2>Recent orders</h2><p>Review customer orders and their status</p></div></div>
    <div className="table-wrap"><table><thead><tr><th>ORDER</th><th>CUSTOMER</th><th>DATE</th><th>TOTAL</th><th>STATUS</th></tr></thead>
      <tbody>{orders.map(o => <tr key={o.id}><td><strong>{o.id}</strong></td><td>{o.customer}</td><td>{o.date}</td><td>${o.total.toFixed(2)}</td>
        <td><span className={`status ${o.status.toLowerCase()}`}>{o.status}</span></td></tr>)}</tbody></table></div>
  </section>;
}