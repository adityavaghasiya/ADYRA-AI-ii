import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ArrowRight, BookOpen, Brain, Compass, GraduationCap, Headphones, Menu, Play, Sparkles, X, Zap } from 'lucide-react'
import * as Icons from 'lucide-react'
import { motion } from 'framer-motion'
import { browsableLearningCategories } from '../data/learningData'
import { setTheme } from '../store/store'
import { ThemeToggle } from '../components/common/UI'

const highlights = [
  [Compass, 'Learn at Your Own Pace', 'A flexible rhythm that fits your day and your goals.'],
  [Sparkles, 'Personalized Learning', 'A learning space shaped around your interests and stage.'],
  [Brain, 'AI Learning Assistant', 'Friendly support to help new ideas click, any time.'],
  [GraduationCap, 'Knowledge for Everyone', 'From school lessons to new skills and lifelong curiosity.'],
]

export function Landing() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme } = useSelector((state) => state.app)
  const dispatch = useDispatch()
  const featuredCategories = browsableLearningCategories.slice(0, 4)

  return <div className={`landing-page simple-home ${theme}`}>
    <header className="simple-home-nav">
      <Link to="/" className="learning-brand"><span><Sparkles size={18}/></span><b>ADYRA <i>AI</i></b><small>Learn Anything. Grow Everywhere.</small></Link>
      <button className="simple-menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation">{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
      <nav className={menuOpen ? 'simple-nav-open' : ''}>
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#learning-categories" onClick={() => setMenuOpen(false)}>Explore Learning</a>
        <Link to="/my-learning-hub" onClick={() => setMenuOpen(false)}>My Learning</Link>
        <Link to="/ai-tutor" onClick={() => setMenuOpen(false)}>AI Assistant</Link>
        <Link to="/profile-hub" onClick={() => setMenuOpen(false)}>Profile</Link>
        <ThemeToggle theme={theme} onToggle={() => dispatch(setTheme(theme === 'dark' ? 'light' : 'dark'))}/>
        <Link to="/personalized-dashboard" className="button button-primary simple-nav-cta" onClick={() => setMenuOpen(false)}>Start Learning <ArrowRight size={15}/></Link>
      </nav>
    </header>

    <main>
      <section id="home" className="simple-hero">
        <div className="simple-hero-copy">
          <span className="hero-pill"><i/> LEARN ANYTHING. GROW EVERYWHERE.</span>
          <h1>Your Learning Journey<br/><span>Starts Here.</span></h1>
          <p>From school education to professional skills, communication to coding, and creativity to knowledge. ADYRA AI brings everything you want to learn into one intelligent platform.</p>
          <div className="simple-hero-actions"><Link to="/personalized-dashboard" className="button button-primary">Start Learning <ArrowRight size={16}/></Link><a href="#learning-categories" className="button button-white"><Play size={14} fill="currentColor"/> Explore Subjects</a></div>
          <div className="simple-hero-proof"><span className="proof-avatars"><i>🎒</i><i>📚</i><i>💼</i></span><span><b>For every age. For every ambition.</b><small>Your own pace, your own path.</small></span></div>
        </div>
        <motion.div className="simple-hero-art" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}>
          <div className="simple-art-orbit art-orbit-one"/><div className="simple-art-orbit art-orbit-two"/>
          <div className="personal-learning-preview">
            <div className="preview-heading"><span><small>YOUR ADYRA LEARNING SPACE</small><b>A curious mind can go anywhere.</b></span><span className="preview-avatar"><Sparkles size={15}/></span></div>
            <div className="preview-path">
              <div className="preview-path-node node-school"><GraduationCap size={17}/></div><i/>
              <div className="preview-path-node node-ai"><Brain size={21}/></div><i/>
              <div className="preview-path-node node-career"><Zap size={17}/></div>
            </div>
            <div className="preview-path-labels"><span>Build foundations</span><span>Find your next step</span></div>
            <div className="preview-current">
              <span className="preview-current-icon"><BookOpen size={17}/></span><div><small>MADE FOR YOUR JOURNEY</small><b>Learning that's yours</b><span>Interests · Goals · Your pace</span></div><ArrowRight size={16}/>
            </div>
            <div className="preview-assistant"><span><Sparkles size={15}/></span><div><b>Your AI learning assistant</b><small>Here whenever you need a hand</small></div><i/></div>
          </div>
          <div className="simple-float-card float-age"><span>🌱</span><b>Every age, every stage</b></div>
          <div className="simple-float-card float-personal"><span><Headphones size={14}/></span><div><b>Personalized for you</b><small>Your own learning path</small></div></div>
        </motion.div>
        <span className="simple-hero-sparkle">✦</span>
      </section>

      <section className="simple-highlights">
        <div className="simple-highlights-inner">{highlights.map(([Icon, title, description]) => <article key={title}><span><Icon size={18}/></span><div><b>{title}</b><small>{description}</small></div></article>)}</div>
      </section>

      <section id="learning-categories" className="simple-categories-section">
        <div className="simple-section-heading"><span className="eyebrow">ONE PLATFORM, MANY WAYS TO GROW</span><h2>Find the thing <span>you want to learn.</span></h2><p>Choose an interest, discover a new one, and build a path that feels right for you.</p></div>
        <div className="simple-category-grid">{featuredCategories.map((category, index) => {
          const Icon = Icons[category.icon] || Sparkles
          return <motion.article className="simple-category-card" key={category.id} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .4, delay: index * .06 }}>
            <span className={`category-icon ${category.accent || 'violet'}`}><Icon size={20}/></span><h3>{category.title}</h3><p>{category.description}</p><div className="simple-category-tags">{category.subcategories.slice(0, 3).map((topic) => <span key={topic}>{topic}</span>)}</div><Link to="/subjects">Explore subject <ArrowRight size={14}/></Link>
          </motion.article>
        })}</div>
        <Link to="/subjects" className="simple-view-all">Explore all learning subjects <ArrowRight size={15}/></Link>
      </section>

      <section className="simple-bottom-cta"><div className="simple-cta-symbol"><Sparkles size={21}/></div><span className="eyebrow">YOUR NEXT STEP CAN START TODAY</span><h2>Learn Anything.<br/><em>Grow Everywhere.</em></h2><p>Your age is just a number. Your curiosity can take you anywhere.</p><Link to="/personalized-dashboard" className="button button-primary">Start Learning <ArrowRight size={15}/></Link></section>
    </main>
    <footer className="simple-home-footer"><Link to="/" className="learning-footer-brand"><Sparkles size={15}/> ADYRA AI</Link><span>Learn Anything. Grow Everywhere.</span><div><Link to="/subjects">Explore Learning</Link><Link to="/ai-tutor">AI Assistant</Link><Link to="/login">Log in</Link></div></footer>
  </div>
}
