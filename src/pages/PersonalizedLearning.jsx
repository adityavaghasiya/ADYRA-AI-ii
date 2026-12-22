import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  ArrowRight, BookOpen, Check, ChevronRight, Clock3, GraduationCap, Play,
  Search, Sparkles, Target, TrendingUp,
} from 'lucide-react'
import * as Icons from 'lucide-react'
import toast from 'react-hot-toast'
import { ProgressBar, StatCard } from '../components/common/UI'
import { browsableLearningCategories, getRecommendedCategories, higherSecondarySubjectsByStream, learningCategories, schoolSubjectsByStage } from '../data/learningData'
import { toggleComplete, toggleTask } from '../store/store'

const iconByName = (name) => Icons[name] || Sparkles

function LearningCategoryCard({ category, onOpen, compact = false }) {
  const Icon = iconByName(category.icon)
  return <article className={`learning-category-card ${compact ? 'compact' : ''}`}>
    <div className={`category-icon ${category.accent || 'violet'}`}><Icon size={20}/></div>
    <h3>{category.title}</h3>
    <p>{category.description}</p>
    <div className="learning-card-topics">{category.topics.slice(0, 3).map((topic) => <span key={topic}>{topic}</span>)}</div>
    <button className="category-explore" onClick={() => onOpen(category.id)}>Explore learning <ArrowRight size={14}/></button>
  </article>
}

function TopPageHeading({ eyebrow, title, description, action }) {
  return <div className="learning-page-heading"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>{action}</div>
}

export function PersonalizedDashboard() {
  const { learnerProfile, tasks } = useSelector((state) => state.app)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [recent] = useState(() => {
    try { return JSON.parse(localStorage.getItem('adyra-recent-learning') || '[]') } catch { return [] }
  })
  const recommended = getRecommendedCategories(learnerProfile)
  const recommendedCategories = recommended.length ? recommended : browsableLearningCategories.slice(0, 4)
  const firstRecommended = recommendedCategories[0]
  const completedGoals = tasks.filter(Boolean).length
  const firstName = learnerProfile?.displayName || 'Learner'

  return <div className="personalized-page">
    <TopPageHeading eyebrow="YOUR LEARNING SPACE" title={`Welcome, ${firstName}!`} description="A fresh day is a good time to learn one new thing." action={<button className="button button-primary" onClick={() => navigate('/subjects')}>Explore all subjects <ArrowRight size={15}/></button>}/>
    <section className="learner-summary-card">
      <div className="learner-summary-icon"><Sparkles size={20}/></div>
      <div className="learner-summary-copy"><span>YOUR LEARNING SPACE</span><b>{learnerProfile ? `${learnerProfile.ageLabel || 'Curious learner'} · ${learnerProfile.educationTitle || 'Self learner'}${learnerProfile.educationDetail ? ` · ${learnerProfile.educationDetail}` : ''}` : 'Ready to explore'}</b><small>{learnerProfile ? 'Your learning space is shaped around your interests.' : 'Explore subjects and find something new to learn.'}</small></div>
    </section>

    <section className="continue-learning-grid">
      <article className="continue-learning-card">
        <div className="continue-learning-top"><span className="eyebrow">A GOOD PLACE TO PICK UP</span><span className="continue-badge"><Clock3 size={12}/> 15 min</span></div>
        <div className="continue-learning-content"><span className="continue-learning-icon"><BookOpen size={22}/></span><div><h2>{recent[0]?.topic || 'Start with something curious'}</h2><p>{recent[0]?.categoryTitle || firstRecommended.title} · A short, focused learning session</p></div></div>
        <ProgressBar value={recent[0]?.progress || 0}/>
        <button className="button button-primary" onClick={() => navigate(`/learning/${recent[0]?.categoryId || firstRecommended.id}`)}>{recent.length ? 'Continue learning' : 'Start learning'} <ArrowRight size={15}/></button>
      </article>
      <article className="daily-goal-card">
        <div className="daily-goal-heading"><span className="goal-icon"><Target size={18}/></span><div><span className="eyebrow">A LITTLE EVERY DAY</span><h3>Today's learning goals</h3></div></div>
        <div className="daily-goal-progress"><div className="goal-progress-ring"><b>{completedGoals}/3</b></div><div><b>You're building a good habit.</b><small>Check off a small win when you're ready.</small></div></div>
        <div className="dashboard-goals">{['Explore one new topic', 'Practice for 10 minutes', 'Ask your AI tutor'].map((goal, index) => <label key={goal}><input type="checkbox" checked={tasks[index]} onChange={() => dispatch(toggleTask(index))}/><span>{goal}</span></label>)}</div>
      </article>
    </section>

    <section className="personal-learning-section">
      <div className="learning-section-title"><div><span className="eyebrow">CHOSEN FOR YOUR JOURNEY</span><h2>Recommended for you</h2><p>{learnerProfile ? 'Based on your education and the subjects you picked.' : 'Explore a few popular areas and find something new.'}</p></div><Link to="/subjects">Explore everything <ArrowRight size={14}/></Link></div>
      <div className="dashboard-category-grid">{recommendedCategories.map((category) => <LearningCategoryCard key={category.id} category={category} onOpen={(id) => navigate(`/learning/${id}`)}/>)}</div>
    </section>

    {recent.length > 0 && <section className="personal-learning-section recent-learning-section"><div className="learning-section-title"><div><span className="eyebrow">PICK UP WHERE YOU LEFT OFF</span><h2>Recently viewed</h2></div><Link to="/my-learning-hub">My learning <ArrowRight size={14}/></Link></div><div className="recent-learning-list">{recent.slice(0, 3).map((item) => <button key={`${item.categoryId}-${item.topic}`} onClick={() => navigate(`/learning/${item.categoryId}`)}><span className="recent-topic-icon"><BookOpen size={17}/></span><span><b>{item.topic}</b><small>{item.categoryTitle}</small></span><ChevronRight size={16}/></button>)}</div></section>}

    <section className="personal-ai-banner"><span><Sparkles size={20}/></span><div><b>Need a hand with something?</b><small>Your AI learning assistant can explain ideas, create practice, and help you plan.</small></div><Link to="/ai-tutor" className="button button-white">Ask your AI tutor <ArrowRight size={14}/></Link></section>
    <section className="personal-progress-strip"><StatCard icon={TrendingUp} label="Learning momentum" value={`${Math.round(completedGoals / 3 * 100)}%`} change="Daily goals progress"/><div><span className="eyebrow">YOUR NEXT STEP</span><b>Curiosity is a great reason to begin.</b><p>Choose a topic that feels useful—or simply interesting.</p></div><button className="button button-primary" onClick={() => navigate(`/learning/${firstRecommended.id}`)}>Keep learning <ArrowRight size={14}/></button></section>
  </div>
}

export function SubjectsPage() {
  const [search, setSearch] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')
  const navigate = useNavigate()
  const filters = ['All', 'School', 'College', 'Skills', 'Interests']
  const filtered = browsableLearningCategories.filter((category) => {
    const matchesSearch = `${category.title} ${category.description} ${category.subcategories.join(' ')}`.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = activeFilter === 'All' ||
      (activeFilter === 'School' && category.id === 'school') ||
      (activeFilter === 'College' && category.id === 'college') ||
      (activeFilter === 'Skills' && ['communication', 'programming', 'professional'].includes(category.id)) ||
      (activeFilter === 'Interests' && ['creativity', 'knowledge', 'mathematics'].includes(category.id))
    return matchesSearch && matchesFilter
  })
  return <div className="personalized-page"><TopPageHeading eyebrow="EXPLORE WHAT YOU CAN LEARN" title="Find something that sparks." description="From the classroom to a new hobby, every subject is a new door."/>
    <div className="subject-search-row"><label className="subject-search"><Search size={17}/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search subjects, skills, or topics"/></label><div className="subject-filters">{filters.map((filter) => <button key={filter} className={filter === activeFilter ? 'active' : ''} onClick={() => setActiveFilter(filter)}>{filter}</button>)}</div></div>
    <div className="subject-category-grid">{filtered.map((category) => <LearningCategoryCard key={category.id} category={category} onOpen={(id) => navigate(`/learning/${id}`)}/>)}</div>
    {!filtered.length && <div className="subject-empty"><Sparkles size={24}/><b>No matches just yet</b><span>Try a different search or category.</span></div>}
  </div>
}

function schoolStageFromStandard(standard) {
  const number = Number((standard || '').match(/\d+/)?.[0] || 0)
  return number <= 5 ? 'primary' : number <= 8 ? 'middle' : number <= 10 ? 'secondary' : 'higher-secondary'
}

const topicExplanations = {
  'English Grammar': 'Learn the building blocks of clear sentences, from parts of speech to tenses and punctuation.',
  'English Speaking': 'Practice useful phrases and build confidence speaking in everyday situations.',
  'Python': 'Start with readable code, variables, decisions, loops, and small programs you can run yourself.',
  'JavaScript': 'Learn how JavaScript brings websites to life with values, functions, and interactive behavior.',
  'Basic Drawing': 'Practice seeing simple shapes, lines, and light before bringing them together in a drawing.',
  'Algebra': 'Use symbols to describe patterns and solve for values you do not know yet.',
}

const schoolChapters = {
  Mathematics: ['Numbers and operations', 'Patterns and algebra', 'Shapes and measurement'],
  Science: ['Living things around us', 'Matter and materials', 'Energy and motion'],
  English: ['Reading for meaning', 'Grammar in context', 'Writing with confidence'],
  Gujarati: ['શબ્દ અને વાક્ય', 'વાંચન સમજ', 'લેખન અભ્યાસ'],
  Hindi: ['शब्द और वाक्य', 'पठन अभ्यास', 'लेखन अभ्यास'],
  'Social Science': ['People and communities', 'Our place in the world', 'History and change'],
  Computer: ['Digital foundations', 'Using technology safely', 'Creative computing'],
  Physics: ['Motion and forces', 'Energy and work', 'Waves and light'],
  Chemistry: ['Atoms and elements', 'Reactions and change', 'Materials around us'],
  Biology: ['Cells and life', 'Living systems', 'Ecology and environment'],
  Accountancy: ['Accounting foundations', 'Journal and ledger', 'Financial statements'],
  Economics: ['Choices and resources', 'Markets and exchange', 'The wider economy'],
}

export function LearningCategoryPage() {
  const { slug } = useParams()
  const { learnerProfile, completed } = useSelector((state) => state.app)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const category = learningCategories.find((item) => item.id === slug) || learningCategories[0]
  const Icon = iconByName(category.icon)
  const educationStage = ['primary', 'middle', 'secondary', 'higher-secondary'].includes(learnerProfile?.educationLevel) ? learnerProfile.educationLevel : 'primary'
  const [standard, setStandard] = useState(() => /^Standard \d+$/.test(learnerProfile?.educationDetail || '') ? learnerProfile.educationDetail : educationLevelsForStage(educationStage)[0])
  const [activeTopic, setActiveTopic] = useState('')
  const [selectedChapter, setSelectedChapter] = useState('')
  const [selectedSchoolTopic, setSelectedSchoolTopic] = useState('Key ideas')
  const [schoolStream, setSchoolStream] = useState('Science')
  const [level, setLevel] = useState('Beginner')
  const [search, setSearch] = useState('')
  const [expanded, setExpanded] = useState({})
  const stage = category.id === 'school' ? schoolStageFromStandard(standard) : educationStage
  const topics = category.id === 'school'
    ? stage === 'higher-secondary' ? higherSecondarySubjectsByStream[schoolStream] : schoolSubjectsByStage[stage]
    : category.subcategories
  const visibleTopics = topics.filter((topic) => topic.toLowerCase().includes(search.toLowerCase()))

  const startTopic = (topic) => {
    setActiveTopic(topic)
    if (category.id === 'school') {
      setSelectedChapter(schoolChapters[topic]?.[0] || 'Introduction and foundations')
      setSelectedSchoolTopic('Key ideas')
    }
    const current = (() => { try { return JSON.parse(localStorage.getItem('adyra-recent-learning') || '[]') } catch { return [] } })()
    const record = { topic, categoryId: category.id, categoryTitle: category.title, progress: 0 }
    localStorage.setItem('adyra-recent-learning', JSON.stringify([record, ...current.filter((item) => item.topic !== topic || item.categoryId !== category.id)].slice(0, 6)))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return <div className="personalized-page category-learning-page">
    <div className="category-crumb"><Link to="/subjects">Explore learning</Link><ChevronRight size={14}/><span>{category.title}</span></div>
    <section className="category-learning-hero"><span className={`category-icon ${category.accent || 'violet'}`}><Icon size={22}/></span><div><span className="eyebrow">YOUR NEXT LEARNING PATH</span><h1>{category.title}</h1><p>{category.description}</p></div><span className="category-stage-chip"><Sparkles size={13}/> Personalized for you</span></section>

    {category.id === 'school' && <section className="learning-filter-panel"><div><span className="eyebrow">MAKE IT YOUR STANDARD</span><b>Choose a standard</b></div><select value={standard} onChange={(event) => { setStandard(event.target.value); setActiveTopic('') }}>{['Standard 1','Standard 2','Standard 3','Standard 4','Standard 5','Standard 6','Standard 7','Standard 8','Standard 9','Standard 10','Standard 11','Standard 12'].map((item) => <option key={item}>{item}</option>)}</select><span className="stage-note">Showing subjects for {standard}</span>{stage === 'higher-secondary' && <><div><span className="eyebrow">CHOOSE YOUR STREAM</span><b>Class 11th &amp; 12th</b></div><select aria-label="Choose a school stream" value={schoolStream} onChange={(event) => { setSchoolStream(event.target.value); setActiveTopic('') }}>{Object.keys(higherSecondarySubjectsByStream).map((stream) => <option key={stream}>{stream}</option>)}</select></>}</section>}
    {category.id === 'programming' && <section className="learning-filter-panel"><div><span className="eyebrow">PICK YOUR PACE</span><b>Choose your level</b></div><div className="level-filter">{['Beginner','Intermediate','Advanced'].map((item) => <button key={item} className={level === item ? 'active' : ''} onClick={() => setLevel(item)}>{item}</button>)}</div></section>}
    {(category.id === 'communication' || category.id === 'creativity') && <section className="learning-filter-panel"><div><span className="eyebrow">EXPLORE BY FORMAT</span><b>{category.id === 'creativity' ? 'Skill level' : 'Practice style'}</b></div><div className="level-filter">{(category.id === 'creativity' ? ['Beginner','Intermediate','Advanced'] : ['All topics','Speaking','Writing','Listening']).map((item) => <button key={item} className={level === item ? 'active' : ''} onClick={() => setLevel(item)}>{item}</button>)}</div></section>}

    <div className="category-topics-heading"><div><span className="eyebrow">{category.id === 'school' ? `${standard.toUpperCase()} SUBJECTS` : 'CHOOSE A TOPIC TO BEGIN'}</span><h2>{category.id === 'school' ? 'Subjects for your standard' : 'Explore topics'}</h2></div><label className="topic-search"><Search size={15}/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find a topic"/></label></div>
    <div className="learning-topic-grid">{visibleTopics.map((topic, index) => <article className={`learning-topic-card ${activeTopic === topic ? 'active' : ''}`} key={topic}><span className="topic-number">{String(index + 1).padStart(2, '0')}</span><div><h3>{topic}</h3><p>{topicExplanations[topic] || `${topic} made approachable with clear explanations, guided examples, and practice at your pace.`}</p></div><button onClick={() => startTopic(topic)}>Start learning <ArrowRight size={14}/></button></article>)}</div>
    {!visibleTopics.length && <div className="subject-empty"><Search size={22}/><b>No topics found</b><span>Try a different topic or clear your search.</span></div>}

    {activeTopic && <section className="active-learning-panel"><div className="active-learning-head"><span className="topic-number">NOW LEARNING</span><button className="close-learning" onClick={() => setActiveTopic('')}>Close</button></div><span className="eyebrow">{category.title.toUpperCase()}</span><h2>{activeTopic}</h2>{category.id === 'school' && <div className="school-study-selects"><label>Chapter<select value={selectedChapter} onChange={(event) => setSelectedChapter(event.target.value)}>{(schoolChapters[activeTopic] || ['Introduction and foundations', 'Learn with an example', 'Practice and review']).map((chapter) => <option key={chapter}>{chapter}</option>)}</select></label><label>Topic<select value={selectedSchoolTopic} onChange={(event) => setSelectedSchoolTopic(event.target.value)}>{['Key ideas', 'Guided example', 'Practice activity'].map((topic) => <option key={topic}>{topic}</option>)}</select></label></div>}<p>{topicExplanations[activeTopic] || `Let's explore ${activeTopic} with an easy first lesson, useful examples, and a short practice activity.`}</p>{category.id === 'programming' && <pre className="topic-code"><code>{activeTopic === 'Python' ? 'name = "Learner"\nprint(f"Hello, {name}!")' : activeTopic === 'JavaScript' ? 'const greeting = "Hello, learner!";\nconsole.log(greeting);' : '// Start with a small idea.\n// Practice one step at a time.'}</code></pre>}<div className="learning-next-steps"><div><span>01</span><b>Explore the key idea</b><small>5 minute lesson</small></div><div><span>02</span><b>Try a guided example</b><small>Learn by doing</small></div><div><span>03</span><b>Practice what you know</b><small>Build confidence</small></div></div><button className="button button-primary" onClick={() => { const recentItems = (() => { try { return JSON.parse(localStorage.getItem('adyra-recent-learning') || '[]') } catch { return [] } })(); localStorage.setItem('adyra-recent-learning', JSON.stringify(recentItems.map((item) => item.topic === activeTopic && item.categoryId === category.id ? { ...item, progress: 100 } : item))); const completionKey = `${category.id}:${activeTopic}`; if (!completed.includes(completionKey)) dispatch(toggleComplete(completionKey)); toast.success('Lesson marked as complete'); setActiveTopic(''); navigate('/my-learning-hub') }}>{completed.includes(`${category.id}:${activeTopic}`) ? 'Completed' : 'Mark lesson complete'} <Check size={15}/></button></section>}

    {category.id === 'creativity' && <section className="creative-gallery-panel"><div className="learning-section-title"><div><span className="eyebrow">MAKE SOMETHING YOURS</span><h2>Creative practice gallery</h2></div></div><div className="creative-activity-grid">{['Shape & shadow study','Five-minute sketch','Color a new idea'].map((title, index) => <button key={title} onClick={() => startTopic(title)}><span>{['◒','✎','◈'][index]}</span><b>{title}</b><small>{index === 0 ? 'Beginner · 10 min' : 'All levels · 15 min'}</small></button>)}</div></section>}

    <section className="category-help-strip"><span><Sparkles size={17}/></span><div><b>Want a simpler explanation?</b><small>Ask your AI learning assistant about {activeTopic || category.title.toLowerCase()}.</small></div><Link to="/ai-tutor">Ask a question <ArrowRight size={13}/></Link></section>
  </div>
}

function educationLevelsForStage(stage) {
  const ranges = { primary: [1, 5], middle: [6, 8], secondary: [9, 10], 'higher-secondary': [11, 12] }
  const [start, end] = ranges[stage] || ranges.primary
  return [`Standard ${start}`, `Standard ${end}`]
}

export function MyLearningHub() {
  const { learnerProfile } = useSelector((state) => state.app)
  const navigate = useNavigate()
  const recommended = getRecommendedCategories(learnerProfile)
  const recommendedCategories = recommended.length ? recommended : browsableLearningCategories.slice(0, 4)
  const recent = (() => { try { return JSON.parse(localStorage.getItem('adyra-recent-learning') || '[]') } catch { return [] } })()
  return <div className="personalized-page"><TopPageHeading eyebrow="YOUR SAVED LEARNING SPACE" title="My Learning" description="Your interests, recent topics, and next steps—all in one place." action={<Link to="/subjects" className="button button-primary">Explore subjects <ArrowRight size={15}/></Link>}/>
    <section className="learner-summary-card"><span className="learner-summary-icon"><GraduationCap size={20}/></span><div className="learner-summary-copy"><span>YOUR PROFILE</span><b>{learnerProfile ? `${learnerProfile.ageLabel || 'Curious learner'} · ${learnerProfile.educationTitle || 'Self learner'}${learnerProfile.educationDetail ? ` · ${learnerProfile.educationDetail}` : ''}` : 'A curious learner'}</b><small>{learnerProfile ? 'Your selected interests are saved on this device.' : 'Start exploring subjects to discover your next topic.'}</small></div></section>
    <section className="personal-learning-section"><div className="learning-section-title"><div><span className="eyebrow">YOUR PERSONAL PATH</span><h2>Learning interests</h2></div></div><div className="dashboard-category-grid">{recommendedCategories.map((category) => <LearningCategoryCard key={category.id} category={category} onOpen={(id) => navigate(`/learning/${id}`)}/>)}</div></section>
    <section className="personal-learning-section"><div className="learning-section-title"><div><span className="eyebrow">RECENTLY EXPLORED</span><h2>Pick up where you left off</h2></div></div>{recent.length ? <div className="recent-learning-list">{recent.map((item) => <button key={`${item.categoryId}-${item.topic}`} onClick={() => navigate(`/learning/${item.categoryId}`)}><span className="recent-topic-icon"><BookOpen size={17}/></span><span><b>{item.topic}</b><small>{item.categoryTitle}</small></span><ChevronRight size={16}/></button>)}</div> : <div className="empty-learning-state"><BookOpen size={22}/><b>Your recent topics will show up here.</b><span>Choose an interest and start exploring.</span></div>}</section>
  </div>
}

export function LearnerProfilePage() {
  const profile = useSelector((state) => state.app.learnerProfile)
  const selected = new Set(profile?.interests || [])
  return <div className="personalized-page"><TopPageHeading eyebrow="YOUR LEARNING PROFILE" title={profile?.displayName ? `Hello, ${profile.displayName}.` : 'Your profile'} description="Your learning choices are stored on this device."/>
    <section className="profile-summary-grid"><div><span className="eyebrow">AGE RANGE</span><b>{profile?.ageLabel || 'Not selected'}</b></div><div><span className="eyebrow">EDUCATION</span><b>{profile?.educationTitle || 'Not selected'}</b></div><div><span className="eyebrow">CURRENT FOCUS</span><b>{profile?.educationDetail || 'Choose a focus area'}</b></div></section>
    <section className="personal-learning-section"><div className="learning-section-title"><div><span className="eyebrow">YOUR INTERESTS</span><h2>Selected learning areas</h2></div></div><div className="profile-interest-list">{learningCategories.filter((category) => selected.has(category.id)).map((category) => <span key={category.id}><Check size={14}/>{category.title}</span>)}</div>{!selected.size && <p>Explore subjects to discover learning areas that interest you.</p>}</section>
  </div>
}

export function AITutorPage() {
  const { learnerProfile } = useSelector((state) => state.app)
  const [messages, setMessages] = useState([{ role: 'assistant', text: `Hello${learnerProfile?.displayName ? `, ${learnerProfile.displayName}` : ''}! I'm your ADYRA AI learning assistant. Ask me about a topic, a coding idea, English grammar, or anything you'd like to understand.` }])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const prompts = ['Explain a topic simply', 'Give me practice questions', 'Help with English grammar', 'Explain a coding concept']
  const send = (value = input) => {
    const question = value.trim()
    if (!question) return
    setMessages((current) => [...current, { role: 'user', text: question }])
    setInput('')
    setTyping(true)
    window.setTimeout(() => {
      const lower = question.toLowerCase()
      const response = lower.includes('quiz') || lower.includes('question')
        ? `Let's practice **${question.replace(/^(give me|generate|make)\s+/i, '')}**. Try this: What is one key idea you have learned so far? Share your answer and I'll help you think it through.`
        : lower.includes('grammar') ? 'A quick grammar tip: every complete sentence needs a subject (who or what) and a verb (the action or state). For example, “The curious learner asks questions.” Subject: “learner”; verb: “asks.” Want to practice with a sentence of your own?'
          : lower.includes('code') || lower.includes('program') || /(python|javascript|typescript|java|c\+\+|react|sql|html|css|node\.js)/i.test(question) ? 'A helpful way to approach a coding idea is to break it into three parts: **input**, **process**, and **output**. Start with one small example, then change one part and observe what happens. Which language or concept are you learning?'
            : `Let's make **${question.replace(/[?!.]+$/, '')}** easier to understand. Start with the main idea, connect it to something you already know, and try one small example. I can also explain it step by step or make a short practice activity.`
      setMessages((current) => [...current, { role: 'assistant', text: response }])
      setTyping(false)
    }, 750)
  }
  return <div className="personalized-page"><TopPageHeading eyebrow="ALWAYS HERE TO HELP" title="Your AI Learning Assistant" description="Ask anything. Get friendly explanations, examples, and a little practice whenever you need it."/>
    <div className="ai-tutor-chat"><div className="ai-tutor-chat-heading"><span><Sparkles size={18}/></span><div><b>ADYRA AI Tutor</b><small><i/> Ready to learn with you</small></div><button onClick={() => setMessages([{ role: 'assistant', text: 'Fresh page, fresh question. What are you curious about?' }])}>New chat</button></div>
      <div className="ai-tutor-messages">{messages.map((message, index) => <div className={`ai-tutor-message ${message.role}`} key={index}><span>{message.role === 'assistant' ? <Sparkles size={15}/> : (learnerProfile?.displayName || 'You').slice(0, 1).toUpperCase()}</span><div><small>{message.role === 'assistant' ? 'ADYRA AI' : 'YOU'}</small><p>{message.text}</p></div></div>)}{typing && <div className="ai-tutor-message assistant"><span><Sparkles size={15}/></span><div><small>ADYRA AI</small><p className="typing-dots">Thinking<span> · · ·</span></p></div></div>}</div>
      <div className="ai-tutor-compose"><div className="ai-tutor-prompts">{prompts.map((prompt) => <button key={prompt} onClick={() => send(prompt)}>{prompt}</button>)}</div><form onSubmit={(event) => { event.preventDefault(); send() }}><input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask your learning question..."/><button aria-label="Send question" disabled={!input.trim()}><ArrowRight size={17}/></button></form><small>Mock assistant for learning practice. No external AI service is connected.</small></div>
    </div>
  </div>
}

