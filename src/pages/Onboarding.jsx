import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ArrowLeft, ArrowRight, Check, ChevronDown, Sparkles } from 'lucide-react'
import * as Icons from 'lucide-react'
import toast from 'react-hot-toast'
import { ageRanges, educationLevels, learningCategories, schoolSubjectsByStage } from '../data/learningData'
import { setLearnerProfile } from '../store/store'

const steps = ['Your age', 'Education', 'Interests']

function IconFor({ name, size = 20 }) {
  const Icon = Icons[name] || Sparkles
  return <Icon size={size}/>
}

export default function Onboarding() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { learnerProfile, user, theme } = useSelector((state) => state.app)
  const [step, setStep] = useState(0)
  const [ageRange, setAgeRange] = useState(learnerProfile?.ageRange || '')
  const [customAge, setCustomAge] = useState(learnerProfile?.customAge || '')
  const [displayName, setDisplayName] = useState(learnerProfile?.displayName || user?.name || '')
  const [educationLevel, setEducationLevel] = useState(learnerProfile?.educationLevel || '')
  const [educationDetail, setEducationDetail] = useState(learnerProfile?.educationDetail || '')
  const [interests, setInterests] = useState(learnerProfile?.interests || [])
  const [selectedTopics, setSelectedTopics] = useState(learnerProfile?.selectedTopics || {})
  const [expanded, setExpanded] = useState({})
  const selectedEducation = educationLevels.find((item) => item.id === educationLevel)
  const selectedAge = ageRanges.find((item) => item.id === ageRange)

  const relevantSchoolSubjects = useMemo(() => schoolSubjectsByStage[educationLevel] || learningCategories.find((item) => item.id === 'school').topics, [educationLevel])
  const ageValid = customAge ? Number(customAge) >= 1 && Number(customAge) <= 120 : Boolean(ageRange)

  const toggleInterest = (id) => {
    setInterests((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  }
  const toggleTopic = (categoryId, topic) => {
    setSelectedTopics((current) => {
      const currentTopics = current[categoryId] || []
      return { ...current, [categoryId]: currentTopics.includes(topic) ? currentTopics.filter((item) => item !== topic) : [...currentTopics, topic] }
    })
  }
  const continueStep = () => {
    if (step === 0 && !ageValid) return toast.error('Choose an age range or enter a valid age')
    if (step === 1 && !educationLevel) return toast.error('Choose your current education level')
    if (step === 2) {
      if (!interests.length) return toast.error('Choose at least one learning interest')
      const ageLabel = customAge ? `${customAge} years old` : selectedAge?.label
      dispatch(setLearnerProfile({
        ageRange: customAge ? '' : ageRange,
        ageLabel,
        customAge: customAge ? Number(customAge) : '',
        displayName: displayName.trim(),
        educationLevel,
        educationTitle: selectedEducation?.title,
        educationDetail,
        interests,
        selectedTopics,
      }))
      navigate('/personalized-dashboard')
      return
    }
    setStep((current) => current + 1)
  }

  return <div className={`onboarding-page ${theme}`}>
    <header className="onboarding-nav"><Link to="/" className="learning-brand"><span><Sparkles size={18}/></span><b>ADYRA <i>AI</i></b><small>Learn Anything. Grow Everywhere.</small></Link><Link to="/" className="onboarding-skip">Back to home</Link></header>
    <main className="onboarding-main">
      <div className="onboarding-progress"><span>LET'S MAKE THIS YOURS</span><b>STEP {step + 1} OF 3</b><div>{steps.map((label, index) => <i key={label} className={index <= step ? 'active' : ''}/>)}</div></div>
      {step === 0 && <section className="onboarding-step">
        <span className="onboarding-step-icon"><IconFor name="Sparkles" size={22}/></span>
        <p className="eyebrow">A GOOD PLACE TO BEGIN</p>
        <p className="onboarding-subtitle">We will personalize your learning experience based on your age and interests.</p>
        <div className="age-option-grid">{ageRanges.map((item) => <button type="button" className={`age-option ${ageRange === item.id && !customAge ? 'selected' : ''}`} key={item.id} onClick={() => { setAgeRange(item.id); setCustomAge('') }}><IconFor name={item.icon} size={19}/><span><b>{item.label}</b><small>{item.detail}</small></span>{ageRange === item.id && !customAge && <Check size={16}/>}</button>)}</div>
        <div className="optional-age-row"><label className="field-label" htmlFor="custom-age">Or enter your age <span>Optional</span></label><div className="optional-age-input"><input id="custom-age" type="number" min="1" max="120" value={customAge} onChange={(event) => setCustomAge(event.target.value)} placeholder="Your age"/><span>years old</span></div></div>
        <label className="field-label name-field" htmlFor="learner-name">What should we call you? <span>Optional</span></label><input id="learner-name" className="onboarding-text-input" value={displayName} onChange={(event) => setDisplayName(event.target.value)} placeholder="Your name"/>
      </section>}

      {step === 1 && <section className="onboarding-step">
        <span className="onboarding-step-icon"><IconFor name="GraduationCap" size={22}/></span>
        <p className="eyebrow">YOUR CURRENT CHAPTER</p>
        <h1>What Is Your Education Level?</h1>
        <p className="onboarding-subtitle">Choose your current education level. You can explore any subject you like.</p>
        <div className="education-option-grid">{educationLevels.map((item) => <button type="button" className={`education-option ${educationLevel === item.id ? 'selected' : ''}`} key={item.id} onClick={() => { setEducationLevel(item.id); setEducationDetail('') }}><span className="education-icon"><IconFor name={item.icon} size={18}/></span><span className="education-copy"><b>{item.title}</b><small>{item.description}</small></span><span className="radio-mark">{educationLevel === item.id && <i/>}</span></button>)}</div>
        {selectedEducation?.detailType === 'standard' && <label className="field-label education-detail" htmlFor="education-detail">Select your current standard<select id="education-detail" value={educationDetail} onChange={(event) => setEducationDetail(event.target.value)}><option value="">Choose a standard</option>{selectedEducation.standards.map((standard) => <option key={standard}>{standard}</option>)}</select></label>}
        {selectedEducation?.detailType === 'degree' && <label className="field-label education-detail" htmlFor="education-detail">Select your degree<select id="education-detail" value={educationDetail} onChange={(event) => setEducationDetail(event.target.value)}><option value="">Choose a degree</option>{selectedEducation.degrees.map((degree) => <option key={degree}>{degree}</option>)}</select></label>}
        {selectedEducation?.detailType === 'text' && <label className="field-label education-detail" htmlFor="education-detail">What are you focused on? <span>Optional</span><input id="education-detail" value={educationDetail} onChange={(event) => setEducationDetail(event.target.value)} placeholder="Your area of interest"/></label>}
      </section>}

      {step === 2 && <section className="onboarding-step interest-step">
        <span className="onboarding-step-icon"><IconFor name="Brain" size={22}/></span>
        <p className="eyebrow">PICK WHAT SPARKS YOUR CURIOSITY</p>
        <h1>What Would You Like to Learn Today?</h1>
        <p className="onboarding-subtitle">Explore different subjects and develop new skills. Choose as many as you like.</p>
        <div className="interest-card-grid">{learningCategories.map((category) => {
          const Icon = Icons[category.icon] || Sparkles
          const isSelected = interests.includes(category.id)
          const topics = category.id === 'school' ? relevantSchoolSubjects : category.subcategories
          return <article className={`interest-card ${isSelected ? 'selected' : ''}`} key={category.id}>
            <button type="button" className="interest-select" onClick={() => toggleInterest(category.id)} aria-pressed={isSelected}><span className={`interest-icon ${category.accent}`}><Icon size={19}/></span><span className="interest-title"><b>{category.title}</b><small>{category.description}</small></span><span className="interest-check">{isSelected && <Check size={14}/>}</span></button>
            <div className="interest-card-footer"><span>{topics.length} topics</span><button type="button" onClick={() => setExpanded((current) => ({ ...current, [category.id]: !current[category.id] }))}>{expanded[category.id] ? 'Hide topics' : 'Explore topics'}<ChevronDown size={13} className={expanded[category.id] ? 'turned' : ''}/></button></div>
            {expanded[category.id] && <div className="interest-topics">{topics.map((topic) => <button type="button" key={topic} className={(selectedTopics[category.id] || []).includes(topic) ? 'active' : ''} onClick={() => { if (!isSelected) toggleInterest(category.id); toggleTopic(category.id, topic) }}>{topic}</button>)}</div>}
          </article>
        })}</div>
        <p className="interest-count">{interests.length ? `${interests.length} learning ${interests.length === 1 ? 'area' : 'areas'} selected` : 'Choose at least one area to personalize your recommendations.'}</p>
      </section>}

      <div className="onboarding-controls">{step > 0 && <button className="onboarding-back" onClick={() => setStep((current) => current - 1)}><ArrowLeft size={16}/> Back</button>}<button className="button button-primary onboarding-continue" onClick={continueStep}>{step === 2 ? 'Build My Learning Space' : 'Continue'} <ArrowRight size={16}/></button></div>
      <p className="onboarding-privacy">Your details stay on this device and help personalize your learning.</p>
    </main>
  </div>
}
