import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Eye, EyeOff, Sparkles } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { setRole, setUser } from '../store/store'
import toast from 'react-hot-toast'

export default function Auth({ mode = 'login' }) {
  const [showPassword, setShowPassword] = useState(false)
  const [params] = useSearchParams()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const isRegister = mode === 'register'
  const isForgot = mode === 'forgot'
  const isReset = mode === 'reset'
  const submit = (e) => {
    e.preventDefault()
    if (!email.includes('@')) return toast.error('Please enter a valid email address')
    if (!isForgot && password.length < 6) return toast.error('Password must be at least 6 characters')
    const user = { name: name || email.split('@')[0], email }
    dispatch(setUser(user)); dispatch(setRole(params.get('role') || 'student'))
    toast.success(isForgot ? 'Password reset link sent!' : isRegister ? 'Your learning journey starts now!' : 'Welcome back!')
    if (!isForgot) navigate(params.get('role') && params.get('role') !== 'student' ? `/${params.get('role')}` : '/app')
  }
  const title = isForgot ? 'Reset your password' : isReset ? 'Choose a new password' : isRegister ? 'Create your account' : 'Welcome back'
  return <div className="auth-page"><div className="auth-side"><Link to="/" className="brand-mark"><span className="brand-symbol"><Sparkles size={19} /></span>ADYRA<span> AI</span></Link><div className="auth-side-content"><span className="eyebrow">YOUR NEXT CHAPTER</span><h2>Curiosity looks<br />good on <em>you.</em></h2><p>Learn a little. Grow a lot. We'll be right here to help you along the way.</p><div className="auth-quote"><div className="stars">★★★★★</div><p>“Finally, a learning platform that feels like it's on my side.”</p><div className="testimonial-person"><img src="https://i.pravatar.cc/80?img=44" alt="" /><span><b>Riley Chen</b><small>ADYRA AI learner</small></span></div></div></div><small className="auth-copyright">© 2025 ADYRA AI. Made for curious minds.</small></div><main className="auth-main"><Link to="/" className="auth-back"><ArrowLeft size={16} /> Back to home</Link><div className="auth-form-wrap"><span className="eyebrow">{isRegister ? 'A FRESH START' : isForgot ? 'NO WORRIES' : 'GOOD TO HAVE YOU BACK'}</span><h1>{title}</h1><p className="auth-subtitle">{isRegister ? 'Your next big thing starts with one small step.' : isForgot ? 'Enter your email and we’ll send you a reset link.' : 'Pick up right where you left off.'}</p>{!isForgot && !isReset && <><button className="social-button" onClick={() => { dispatch(setUser({ name: 'Alex Morgan', email: 'alex@example.com' })); navigate('/app') }}><b className="google-g">G</b> Continue with Google</button><div className="or-divider"><span />or continue with email<span /></div></>}<form onSubmit={submit}>{isRegister && <label className="form-field"><span>Your name</span><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Alex Morgan" required /></label>}<label className="form-field"><span>Email address</span><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required /></label>{!isForgot && <label className="form-field"><span>Password {isRegister && <small>(at least 6 characters)</small>}</span><div className="password-wrap"><input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" minLength={6} required /><button type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>}{!isRegister && !isForgot && <div className="auth-inline"><label><input type="checkbox" defaultChecked /> Remember me</label><Link to="/forgot-password">Forgot password?</Link></div>}<button className="button button-primary auth-submit">{isForgot ? 'Send reset link' : isRegister ? 'Create my account' : 'Log in'} <ArrowRight size={16} /></button></form>{isForgot && <p className="auth-switch">Remembered it? <Link to="/login">Back to log in</Link></p>}{!isForgot && <p className="auth-switch">{isRegister ? 'Already have an account?' : 'New to ADYRA AI?'} <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Log in' : 'Create an account'}</Link></p>}<p className="auth-terms">By continuing, you agree to our <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</p></div></main></div>
}
