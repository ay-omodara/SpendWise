import './sidebar.css'
import type { Page } from '../App'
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
  navigatePage: (page: Page)=> void
}
function Sidebar({ isSidebarOpen, handleToggleSidebar, navigatePage } : SidebarProps) {
  return (
    <aside className={isSidebarOpen ? "sidebar open" : "sidebar closed"}>
      <div className="sidebar-brand">
        {isSidebarOpen &&<h2>SpendWise</h2> }
      <button onClick={handleToggleSidebar}>
        <span>☰</span>
      </button>
      </div>
      
      <nav className="sidebar-navigation">
        <a href="#"
          onClick={() => navigatePage('dashboard')}>
          <LayoutDashboard size={20}/>
          {isSidebarOpen && <span>Dashboard</span>}</a>
        <a href="#"
        onClick={() => navigatePage('transactions')}>
        <Receipt size={20}/>
          {isSidebarOpen && <span>Transactions</span>}</a>
        <a href="#"
        onClick={() => navigatePage('analytics')}>
          <ChartNoAxesColumnIncreasing size={20}/>
          {isSidebarOpen && <span>Analytics</span>}</a>
        <a href="#"
        onClick={() => navigatePage('categories')}>
          <Folder size={20}/>
          {isSidebarOpen && <span>Categories</span>}</a>
        <a href="#"
        onClick={() => navigatePage('settings')}>
          <Settings size={20}/>
          {isSidebarOpen && <span>Settings</span>}</a>
      </nav>
    </aside>
  )
}

export default Sidebar