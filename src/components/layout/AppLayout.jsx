import { useState } from 'react'
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Bell, BookOpen, ChevronDown, GraduationCap, Menu, Search, X, LogOut, UserRound, ShieldCheck, Presentation, Sparkles } from 'lucide-react'
import { navGroups } from '../../data/mockData'
import { setRole, setUser } from '../../store/store'
import { SearchBar, ThemeToggle } from '../common/UI'
import toast from 'react-hot-toast'

const icons = { LayoutDashboard: 'LayoutDashboard', Compass: 'Compass', BookOpen: 'BookOpen', Sparkles: 'Sparkles', FileQuestion: 'FileQuestion', CalendarDays: 'CalendarDays', NotebookPen: 'NotebookPen', Layers3: 'Layers3', ChartNoAxesCombined: 'ChartNoAxesCombined', Trophy: 'Trophy', Settings: 'Settings' }
import * as Lucide from 'lucide-react'

export default function AppLayout() {
  const { theme, role, user } = useSelector((s) => s.app)
  const dispatch = useDispatch()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [search, setSearch] = useState('')
  const navigate = useNavigate()
  const submitSearch = (event) => {
    if (event.key === 'Enter' && search.trim()) navigate(`/courses?q=${encodeURIComponent(search.trim())}`)
  }
  const roleTitle = role === 'admin' ? 'Administrator' : role === 'instructor' ? 'Instructor' : 'Student'
  const signOut = () => { dispatch(setUser(null)); navigate('/login'); toast.success('Signed out successfully') }

  return <div className={`app-shell ${theme}`}>
    <aside className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
      <div className="brand-lockup"><Link to="/" className="brand-mark"><span className="brand-symbol"><Sparkles size={19} /></span>ADYRA<span> AI</span></Link><button className="mobile-close icon-button" onClick={() => setMobileOpen(false)}><X size={20} /></button></div>
      <div className="workspace-switch"><span className="workspace-avatar">{role === 'admin' ? 'A' : role === 'instructor' ? 'I' : 'L'}</span><span><b>ADYRA Learning</b><small>{roleTitle} workspace</small></span><ChevronDown size={15} /></div>
      <nav className="side-nav">
        {navGroups.map((group) => <div className="nav-group" key={group.title}><span className="nav-label">{group.title}</span>
          {group.links.map(([label, path, icon]) => {
            const Icon = Lucide[icons[icon]] || BookOpen
            return <NavLink key={path} to={path} end={path === '/app'} onClick={() => setMobileOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><Icon size={18} /><span>{label}</span>{label === 'AI assistant' && <i className="nav-new">NEW</i>}</NavLink>
          })}
        </div>)}
        {role !== 'student' && <div className="nav-group"><span className="nav-label">WORKSPACE</span><NavLink to={`/${role}`} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}><Presentation size={18} /><span>{role === 'admin' ? 'Admin console' : 'Instructor studio'}</span></NavLink></div>}
      </nav>
      <div className="sidebar-bottom"><div className="upgrade-card"><span className="upgrade-icon"><Sparkles size={16} /></span><strong>Unlock your potential</strong><p>Get unlimited access to all AI tools.</p><button onClick={() => toast('You’re on the list! Plans are coming soon.')}>Explore plans <span>→</span></button></div><div className="sidebar-user"><img src="https://i.pravatar.cc/80?img=47" alt="" /><span><b>{user?.name || 'Alex Morgan'}</b><small>{user?.email || 'alex.morgan@email.com'}</small></span><button className="icon-button" onClick={() => setProfileOpen(!profileOpen)} aria-label="Open profile menu"><ChevronDown size={16} /></button>{profileOpen && <div className="profile-menu"><button onClick={() => { navigate('/profile'); setProfileOpen(false) }}><UserRound size={15} /> My profile</button><button onClick={signOut}><LogOut size={15} /> Sign out</button></div>}</div></div>
    </aside>
    {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Close menu" />}
    <main className="main-shell"><header className="topbar"><button className="menu-toggle icon-button" onClick={() => setMobileOpen(true)}><Menu size={21} /></button><div className="topbar-search"><SearchBar value={search} onChange={setSearch} onKeyDown={submitSearch} /></div><div className="top-actions"><div className="role-picker"><select value={role} onChange={(e) => { dispatch(setRole(e.target.value)); navigate(e.target.value === 'student' ? '/app' : `/${e.target.value}`) }} aria-label="Switch dashboard role"><option value="student">Student view</option><option value="instructor">Instructor view</option><option value="admin">Admin view</option></select><ChevronDown size={14} /></div><ThemeToggle theme={theme} onToggle={() => dispatch({ type: 'app/setTheme', payload: theme === 'dark' ? 'light' : 'dark' })} /><button className="icon-button notification-button" aria-label="Notifications" onClick={() => toast('You’re all caught up!')}><Bell size={18} /><i /></button><button className="top-avatar" onClick={() => navigate('/profile')}><img src="https://i.pravatar.cc/80?img=47" alt="Profile" /></button></div></header>
      <div className="top-search-mobile"><SearchBar value={search} onChange={setSearch} onKeyDown={submitSearch} /></div><div className="page-content"><Outlet context={{ search }} /></div>
    </main>
  </div>
}
