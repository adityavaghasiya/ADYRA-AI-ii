import { configureStore, createSlice } from '@reduxjs/toolkit'

const saved = (() => {
  try { return JSON.parse(localStorage.getItem('learnai-state') || '{}') } catch { return {} }
})()

const appSlice = createSlice({
  name: 'app',
  initialState: {
    theme: saved.theme || 'light',
    role: saved.role || 'student',
    user: saved.user || null,
    learnerProfile: saved.learnerProfile || null,
    completed: saved.completed || [],
    tasks: saved.tasks || [true, false, false],
  },
  reducers: {
    setTheme(state, action) { state.theme = action.payload },
    setRole(state, action) { state.role = action.payload },
    setUser(state, action) { state.user = action.payload },
    setLearnerProfile(state, action) { state.learnerProfile = action.payload },
    toggleComplete(state, action) {
      state.completed = state.completed.includes(action.payload)
        ? state.completed.filter((item) => item !== action.payload)
        : [...state.completed, action.payload]
    },
    toggleTask(state, action) { state.tasks[action.payload] = !state.tasks[action.payload] },
  },
})

export const { setTheme, setRole, setUser, setLearnerProfile, toggleComplete, toggleTask } = appSlice.actions
export const store = configureStore({ reducer: { app: appSlice.reducer } })

store.subscribe(() => {
  const { theme, role, user, learnerProfile, completed, tasks } = store.getState().app
  localStorage.setItem('learnai-state', JSON.stringify({ theme, role, user, learnerProfile, completed, tasks }))
})
