import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Menu, Sparkles, X } from 'lucide-react'
import { setTheme } from '../../store/store'
import { ThemeToggle } from '../common/UI'

export default function LearningLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme, user } = useSelector((state) => state.app)
  const dispatch = useDispatch()
  const closeMenu = () => setMenuOpen(false)
  return <div className={`learning-shell ${theme}`}>
    <header className="learning-navbar">
      <Link to="/" className="learning-brand" onClick={closeMenu}><span><Sparkles size={18}/></span><b>ADYRA <i>AI</i></b><small>Learn Anything. Grow Everywhere.</small></Link>
      <button className="learning-menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation">{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
      <nav className={menuOpen ? 'learning-nav-open' : ''}>
        <NavLink to="/" onClick={closeMenu}>Home</NavLink>
        <NavLink to="/subjects" onClick={closeMenu}>Explore Learning</NavLink>
        <NavLink to="/my-learning-hub" onClick={closeMenu}>My Learning</NavLink>
        <NavLink to="/ai-tutor" onClick={closeMenu}>AI Assistant</NavLink>
        <NavLink to="/profile-hub" onClick={closeMenu}>{user?.name || 'Profile'}</NavLink>
        <ThemeToggle theme={theme} onToggle={() => dispatch(setTheme(theme === 'dark' ? 'light' : 'dark'))}/>
      </nav>
    </header>
    <main className="learning-layout-main"><Outlet/></main>
    <footer className="learning-footer"><Link to="/" className="learning-footer-brand"><Sparkles size={15}/> ADYRA AI</Link><span>Learn Anything. Grow Everywhere.</span><span>Personalized learning, powered by intelligence.</span></footer>
  </div>
}
