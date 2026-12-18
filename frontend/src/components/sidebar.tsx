import './sidebar.css'

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h2>SpendWise</h2>
      </div>

      <nav className="sidebar-navigation">
        <a href="#">Dashboard</a>
        <a href="#">Transactions</a>
        <a href="#">Analytics</a>
        <a href="#">Categories</a>
        <a href="#">Settings</a>
      </nav>
    </aside>
  )
}

export default Sidebar