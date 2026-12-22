export const ageRanges = [
  { id: 'under-10', label: 'Under 10', detail: 'Building early foundations', icon: 'Rocket' },
  { id: '10-15', label: '10–15', detail: 'Exploring and growing', icon: 'Sparkles' },
  { id: '16-18', label: '16–18', detail: 'Finding your direction', icon: 'Compass' },
  { id: '19-24', label: '19–24', detail: 'Shaping your next chapter', icon: 'GraduationCap' },
  { id: '25-35', label: '25–35', detail: 'Growing skills and careers', icon: 'BriefcaseBusiness' },
  { id: '36-50', label: '36–50', detail: 'Making room to grow', icon: 'Lightbulb' },
  { id: 'above-50', label: 'Above 50', detail: 'Curiosity has no age limit', icon: 'Heart' },
]

export const educationLevels = [
  { id: 'primary', title: 'Primary School', description: 'Standard 1 to 5', detailType: 'standard', standards: ['Standard 1', 'Standard 2', 'Standard 3', 'Standard 4', 'Standard 5'], icon: 'BookOpen' },
  { id: 'middle', title: 'Middle School', description: 'Standard 6 to 8', detailType: 'standard', standards: ['Standard 6', 'Standard 7', 'Standard 8'], icon: 'BookOpenCheck' },
  { id: 'secondary', title: 'Secondary School', description: 'Standard 9 to 10', detailType: 'standard', standards: ['Standard 9', 'Standard 10'], icon: 'School' },
  { id: 'higher-secondary', title: 'Higher Secondary', description: 'Standard 11 to 12', detailType: 'standard', standards: ['Standard 11', 'Standard 12'], icon: 'GraduationCap' },
  { id: 'undergraduate', title: 'Undergraduate', description: 'College / Bachelor’s Degree', detailType: 'degree', degrees: ['BCA', 'BBA', 'B.Tech', 'B.Com', 'B.Sc', 'BA', 'Other degree'], icon: 'University' },
  { id: 'postgraduate', title: 'Postgraduate', description: 'Master’s Degree', detailType: 'degree', degrees: ['MCA', 'MBA', 'M.Tech', 'M.Com', 'M.Sc', 'MA', 'Other degree'], icon: 'GraduationCap' },
  { id: 'graduate', title: 'Graduate', description: 'Completed Graduation', detailType: 'text', icon: 'Award' },
  { id: 'professional', title: 'Working Professional', description: 'Learning alongside your career', detailType: 'text', icon: 'BriefcaseBusiness' },
  { id: 'self-learner', title: 'Other / Self Learner', description: 'Learning in your own way', detailType: 'text', icon: 'Sparkles' },
]

export const learningCategories = [
  {
    id: 'communication', title: 'Communication Skills', icon: 'MessageCircle', accent: 'violet',
    description: 'Express yourself with confidence in every conversation.',
    subcategories: ['English Grammar', 'English Speaking', 'English Writing', 'English Vocabulary', 'Daily Conversation', 'Pronunciation', 'Interview Communication', 'Public Speaking', 'Listening Skills', 'Business Communication'],
    topics: ['Everyday English', 'Confident speaking', 'Writing clearly'],
  },
  {
    id: 'programming', title: 'Programming & Coding', icon: 'Code', accent: 'blue',
    description: 'Turn curious ideas into practical coding skills.',
    subcategories: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'TypeScript', 'React.js', 'Node.js', 'HTML & CSS', 'PHP', 'SQL', 'Go', 'Rust', 'Data Structures and Algorithms', 'Problem Solving'],
    topics: ['Beginner', 'Intermediate', 'Advanced'],
  },
  {
    id: 'school', title: 'School Education', icon: 'GraduationCap', accent: 'peach',
    description: 'Make school subjects feel clear, approachable, and fun.',
    subcategories: ['Standard 1 to 5', 'Standard 6 to 8', 'Standard 9 to 10', 'Standard 11 to 12'],
    topics: ['Mathematics', 'Science', 'English', 'Gujarati', 'Hindi', 'Social Science', 'Computer', 'Physics', 'Chemistry', 'Biology', 'Accountancy', 'Economics'],
  },
  {
    id: 'college', title: 'College & University', icon: 'University', accent: 'mint',
    description: 'Get thoughtful support for your degree and what comes next.',
    subcategories: ['BCA', 'BBA', 'B.Tech', 'B.Com', 'B.Sc', 'BA', 'MCA', 'MBA', 'M.Tech', 'M.Com', 'Other Degrees'],
    topics: ['Study support', 'Projects', 'Career pathways'],
  },
  {
    id: 'creativity', title: 'Drawing & Creativity', icon: 'Palette', accent: 'rose',
    description: 'Explore visual ideas and grow your creative confidence.',
    subcategories: ['Basic Drawing', 'Pencil Sketching', 'Portrait Drawing', 'Digital Art', 'Painting', 'Illustration', 'Graphic Design', 'UI/UX Design', '3D Design'],
    topics: ['Guided tutorials', 'Practice activities', 'Creative gallery'],
  },
  {
    id: 'knowledge', title: 'General Knowledge', icon: 'Brain',
    accent: 'gold', description: 'Follow your curiosity across the wider world.',
    subcategories: ['General Knowledge', 'History', 'Geography', 'Science Facts', 'Current Affairs', 'Technology', 'Space and Astronomy'],
    topics: ['Explore a topic', 'Quick reads', 'Knowledge checks'],
  },
  {
    id: 'mathematics', title: 'Mathematics', icon: 'Calculator', accent: 'blue',
    description: 'Build understanding one satisfying problem at a time.',
    subcategories: ['Basic Mathematics', 'Algebra', 'Geometry', 'Trigonometry', 'Calculus', 'Statistics', 'Logical Reasoning'],
    topics: ['Guided examples', 'Practice problems', 'Step-by-step help'],
  },
  {
    id: 'professional', title: 'Professional Skills', icon: 'BriefcaseBusiness', accent: 'violet',
    description: 'Strengthen the skills that help you thrive at work.',
    subcategories: ['Interview Preparation', 'Resume Building', 'Leadership', 'Business Skills', 'Digital Marketing', 'Excel', 'Financial Literacy', 'Career Development'],
    topics: ['Career growth', 'Practical skills', 'Job readiness'],
  },
]

export const browsableLearningCategories = learningCategories.filter((category) => category.id !== 'creativity')

export const higherSecondarySubjectsByStream = {
  Science: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English', 'Computer Science', 'Informatics Practices', 'Physical Education'],
  Commerce: ['Accountancy', 'Business Studies', 'Economics', 'Statistics', 'Mathematics', 'English', 'Entrepreneurship', 'Computer Science', 'Physical Education'],
  'Arts (Humanities)': ['History', 'Geography', 'Political Science', 'Sociology', 'Psychology', 'Economics', 'English', 'Fine Arts', 'Home Science', 'Physical Education'],
}

export const schoolSubjectsByStage = {
  primary: ['Mathematics', 'Science', 'English', 'Gujarati', 'Hindi', 'Computer'],
  middle: ['Mathematics', 'Science', 'English', 'Gujarati', 'Hindi', 'Social Science', 'Computer'],
  secondary: ['Mathematics', 'Science', 'English', 'Gujarati', 'Hindi', 'Social Science', 'Computer', 'Physics', 'Chemistry', 'Biology'],
  'higher-secondary': [...new Set(Object.values(higherSecondarySubjectsByStream).flat())],
}

export const getEducationCategoryId = (educationId = '') => {
  if (['primary', 'middle', 'secondary', 'higher-secondary'].includes(educationId)) return 'school'
  if (['undergraduate', 'postgraduate', 'graduate'].includes(educationId)) return 'college'
  if (educationId === 'professional') return 'professional'
  return 'knowledge'
}

export const getRecommendedCategories = (profile) => {
  if (!profile) return []
  const selected = Array.isArray(profile.interests) ? profile.interests : []
  const relevant = getEducationCategoryId(profile.educationLevel)
  const ids = [...new Set([relevant, ...selected])]
  return browsableLearningCategories.filter((category) => ids.includes(category.id))
}
