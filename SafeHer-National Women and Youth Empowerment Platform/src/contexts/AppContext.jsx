import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import i18n from '../i18n'

const AppContext = createContext(null)
const availableLanguages = ['en', 'am', 'om', 'ti', 'so', 'aa', 'sid', 'wal', 'gam', 'gur']

function readUser() {
  const savedUser = window.localStorage.getItem('safeher-user')
  if (!savedUser) return null

  try {
    const user = JSON.parse(savedUser)
    return user && typeof user.name === 'string' && typeof user.role === 'string' ? user : null
  } catch (error) {
    if (error instanceof SyntaxError) return null
    throw error
  }
}

export function AppProvider({ children }) {
  const { t } = useTranslation()
  const [language, setLanguage] = useState(() => {
    const savedLanguage = window.localStorage.getItem('safeher-language')
    return availableLanguages.includes(savedLanguage) ? savedLanguage : 'en'
  })
  const [theme, setTheme] = useState(() => window.localStorage.getItem('safeher-theme') === 'dark' ? 'dark' : 'light')
  const [user, setUser] = useState(readUser)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  useEffect(() => {
    window.localStorage.setItem('safeher-language', language)
    document.documentElement.lang = language
    document.documentElement.dir = 'ltr'
    void i18n.changeLanguage(language)
  }, [language])

  useEffect(() => {
    window.localStorage.setItem('safeher-theme', theme)
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  const notify = useCallback((message) => {
    window.clearTimeout(toastTimer.current)
    setToast(message)
    toastTimer.current = window.setTimeout(() => setToast(''), 2600)
  }, [])

  const login = useCallback((role, name) => {
    const next = { name: name?.trim() || 'Liya Bekele', role }
    setUser(next)
    window.localStorage.setItem('safeher-user', JSON.stringify(next))
    notify('Demo session started')
  }, [notify])

  const logout = useCallback(() => {
    setUser(null)
    window.localStorage.removeItem('safeher-user')
    notify('Demo session ended')
  }, [notify])

  const value = useMemo(() => ({
    language,
    setLanguage,
    theme,
    setTheme,
    user,
    login,
    logout,
    t,
    notify,
    toast,
  }), [language, theme, user, login, logout, t, notify, toast])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used within AppProvider')
  return context
}
