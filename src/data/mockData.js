export const courses = [
  { id: 1, title: 'The Complete UI/UX Design Course', category: 'Design', instructor: 'Sophie Chen', rating: '4.9', students: '2.4k', level: 'Beginner', duration: '12h 30m', progress: 68, image: 'photo-1561070791-2526d30994b5', color: '#f0efff', icon: '✳', price: '$49' },
  { id: 2, title: 'Modern React & Frontend Engineering', category: 'Development', instructor: 'Marcus Johnson', rating: '4.8', students: '1.8k', level: 'Intermediate', duration: '18h 15m', progress: 32, image: 'photo-1633356122544-f134324a6cee', color: '#eaf3ff', icon: '⌘', price: '$59' },
  { id: 3, title: 'Data Science with Python', category: 'Data Science', instructor: 'Priya Sharma', rating: '4.9', students: '3.1k', level: 'Intermediate', duration: '22h', progress: 0, image: 'photo-1551288049-bebda4e38f71', color: '#eaf8f3', icon: '◉', price: '$69' },
  { id: 4, title: 'Productivity & Personal Growth', category: 'Business', instructor: 'Oliver James', rating: '4.7', students: '940', level: 'Beginner', duration: '6h 45m', progress: 0, image: 'photo-1434030216411-0b793f4b4173', color: '#fff3e9', icon: '✦', price: '$39' },
  { id: 5, title: 'AI for Everyone: A Practical Guide', category: 'AI & ML', instructor: 'Dr. Elena Vasquez', rating: '5.0', students: '5.2k', level: 'Beginner', duration: '8h 10m', progress: 0, image: 'photo-1677442136019-21780ecad995', color: '#f1ecff', icon: '✧', price: '$45' },
  { id: 6, title: 'Brand Strategy for the Digital Age', category: 'Design', instructor: 'Sophie Chen', rating: '4.8', students: '1.2k', level: 'Advanced', duration: '10h 20m', progress: 0, image: 'photo-1558655146-9f40138edfeb', color: '#fff0f3', icon: '◈', price: '$55' },
]

export const activityData = [
  { day: 'Mon', hours: 1.8 }, { day: 'Tue', hours: 2.6 }, { day: 'Wed', hours: 1.2 },
  { day: 'Thu', hours: 3.4 }, { day: 'Fri', hours: 2.1 }, { day: 'Sat', hours: 3.8 }, { day: 'Sun', hours: 2.7 },
]

export const navGroups = [
  { title: 'LEARN', links: [['Overview', '/app', 'LayoutDashboard'], ['Explore courses', '/courses', 'Compass'], ['My learning', '/my-learning', 'BookOpen'], ['AI assistant', '/assistant', 'Sparkles']] },
  { title: 'TOOLS', links: [['AI quiz generator', '/quiz', 'FileQuestion'], ['Study planner', '/planner', 'CalendarDays'], ['AI notes', '/notes', 'NotebookPen'], ['Flashcards', '/flashcards', 'Layers3']] },
  { title: 'YOUR SPACE', links: [['Progress', '/progress', 'ChartNoAxesCombined'], ['Achievements', '/achievements', 'Trophy'], ['Settings', '/profile', 'Settings']] },
]

export const faqs = [
  ['What is LearnAI?', 'LearnAI combines expert-led courses with an AI study companion that personalizes explanations, practice, and your learning plan.'],
  ['Can I try it for free?', 'Absolutely. You can explore free courses and use the core learning tools before choosing a plan.'],
  ['How does the AI assistant help me?', 'Ask questions about a topic, get step-by-step explanations, generate practice questions, or summarize lessons.'],
  ['Can I learn at my own pace?', 'Every course is on-demand, so you can learn wherever and whenever works for you.'],
]
