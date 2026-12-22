import { useState } from 'react'
import { ChevronDown, Search, Sun, Moon, X, ArrowUpRight, Sparkles } from 'lucide-react'

export function Button({ children, variant = 'primary', className = '', ...props }) {
  return <button className={`button button-${variant} ${className}`} {...props}>{children}</button>
}

export function SectionHeading({ eyebrow, title, action }) {
  return <div className="section-heading">{eyebrow && <span className="eyebrow">{eyebrow}</span>}<div className="heading-row"><h2>{title}</h2>{action}</div></div>
}

export function ProgressBar({ value = 0, color = 'var(--brand)' }) {
  return <div className="progress-track"><span style={{ width: `${value}%`, background: color }} /></div>
}

export function StatCard({ icon: Icon, label, value, change, tone = 'purple' }) {
  return <article className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={19} /></div><div className="stat-change">{change}</div><p>{label}</p><strong>{value}</strong></article>
}

export function SearchBar({ value, onChange, onKeyDown, placeholder = 'Search anything...' }) {
  return <label className="search-field"><Search size={17} /><input value={value} onChange={(e) => onChange(e.target.value)} onKeyDown={onKeyDown} placeholder={placeholder} /><kbd>⌘ K</kbd></label>
}

export function ThemeToggle({ theme, onToggle }) {
  return <button className="icon-button" aria-label="Toggle theme" onClick={onToggle}>{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button>
}

export function CourseCard({ course, onOpen, compact = false }) {
  return <article className={`course-card ${compact ? 'compact' : ''}`}>
    <button className="course-cover" style={{ backgroundColor: course.color }} onClick={() => onOpen(course)} aria-label={`View ${course.title}`}>
      <img src={`https://images.unsplash.com/${course.image}?auto=format&fit=crop&w=800&q=80`} alt="" />
      <span className="course-category">{course.category}</span>
    </button>
    <div className="course-body">
      <div className="course-meta"><span>★ {course.rating}</span><span>{course.duration}</span></div>
      <h3>{course.title}</h3><p className="muted">by {course.instructor}</p>
      {course.progress > 0 ? <><div className="progress-label"><span>Course progress</span><strong>{course.progress}%</strong></div><ProgressBar value={course.progress} /></> :
        <div className="course-footer"><span className="level">{course.level}</span><Button variant="light" onClick={() => onOpen(course)}>View course <ArrowUpRight size={15} /></Button></div>}
    </div>
  </article>
}

export function Modal({ title, children, onClose }) {
  return <div className="modal-backdrop" onMouseDown={onClose}><section className="modal-card" onMouseDown={(e) => e.stopPropagation()}><div className="modal-head"><h3>{title}</h3><button className="icon-button" onClick={onClose}><X size={18} /></button></div>{children}</section></div>
}

export function EmptyState({ title, detail }) {
  return <div className="empty-state"><div><Sparkles size={24} /></div><h3>{title}</h3><p>{detail}</p></div>
}

export function SelectField({ label, children, ...props }) {
  return <label className="form-field"><span>{label}</span><div className="select-wrap"><select {...props}>{children}</select><ChevronDown size={16} /></div></label>
}
