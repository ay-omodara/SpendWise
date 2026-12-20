import './sidebar.css'
import {
  LayoutDashboard,
  Receipt,
  ChartNoAxesColumnIncreasing,
  Folder,
  Settings
} from 'lucide-react'
interface SidebarProps {
  isSidebarOpen: boolean
  handleToggleSidebar: () => void
}
function Sidebar({ isSidebarOpen, handleToggleSidebar } : SidebarProps) {
  return (
    <aside className={isSidebarOpen ? "sidebar open" : "sidebar closed"}>
      <div className="sidebar-brand">
        {isSidebarOpen &&<h2>SpendWise</h2> }
      <button onClick={handleToggleSidebar}>
        <span>☰</span>
      </button>
      </div>
      
      <nav className="sidebar-navigation">
        <a href="#">
          <LayoutDashboard size={20}/>
          {isSidebarOpen && <span>Dashboard</span>}</a>
        <a href="#">
        <Receipt size={20}/>
          {isSidebarOpen && <span>Transactions</span>}</a>
        <a href="#">
          <ChartNoAxesColumnIncreasing size={20}/>
          {isSidebarOpen && <span>Analytics</span>}</a>
        <a href="#">
          <Folder size={20}/>
          {isSidebarOpen && <span>Categories</span>}</a>
        <a href="#">
          <Settings size={20}/>
          {isSidebarOpen && <span>Settings</span>}</a>
      </nav>
    </aside>
  )
}

export default Sidebar