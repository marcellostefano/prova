import { createContext, useContext, useState, useCallback, useEffect } from 'react'

const AppContext = createContext(null)

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('civictruth_theme') || 'dark')
  const [currentScreen, setCurrentScreen] = useState('splash')
  const [history, setHistory] = useState(['splash'])
  const [params, setParams] = useState({})
  const [toast, setToast] = useState(null)
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('civictruth_user') || 'null'))
  const [selectedTopics, setSelectedTopics] = useState(() => JSON.parse(localStorage.getItem('civictruth_topics') || '[]'))

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('civictruth_theme', theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme(t => t === 'dark' ? 'light' : 'dark')
  }, [])

  const navigate = useCallback((screen, newParams = {}) => {
    setParams(newParams)
    setCurrentScreen(screen)
    setHistory(h => [...h, screen])
  }, [])

  const goBack = useCallback(() => {
    if (history.length > 1) {
      const newHistory = history.slice(0, -1)
      setHistory(newHistory)
      setCurrentScreen(newHistory[newHistory.length - 1])
    }
  }, [history])

  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type })
  }, [])

  const hideToast = useCallback(() => {
    setToast(null)
  }, [])

  const value = {
    theme,
    toggleTheme,
    currentScreen,
    navigate,
    goBack,
    params,
    toast,
    showToast,
    hideToast,
    user,
    setUser,
    selectedTopics,
    setSelectedTopics,
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export default AppContext
