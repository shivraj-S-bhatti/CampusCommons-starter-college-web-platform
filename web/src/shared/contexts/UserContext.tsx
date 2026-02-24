import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { apiClient } from '@/features/marketplace/api/api'

interface User {
  id: string
  name: string
  email: string
  pictureUrl?: string
}

interface UserContextType {
  user: User | null
  setUser: (user: User | null) => void
  logout: () => void
  isAuthenticated: boolean
  isLoading: boolean
  devBypassActive: boolean
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<User | null>(() => {
    const id = localStorage.getItem('userId')
    const email = localStorage.getItem('userEmail')
    if (!id || !email) return null
    return {
      id,
      email,
      name: localStorage.getItem('userName') || '',
      pictureUrl: localStorage.getItem('userPictureUrl') || undefined,
    }
  })
  const [isLoading, setIsLoading] = useState(true)
  const [devBypassActive, setDevBypassActive] = useState(false)

  const setUser = useCallback((next: User | null) => {
    if (next) {
      localStorage.setItem('userId', next.id)
      localStorage.setItem('userName', next.name)
      localStorage.setItem('userEmail', next.email)
      if (next.pictureUrl) localStorage.setItem('userPictureUrl', next.pictureUrl)
    } else {
      localStorage.removeItem('userId')
      localStorage.removeItem('userName')
      localStorage.removeItem('userEmail')
      localStorage.removeItem('userPictureUrl')
    }
    setUserState(next)
  }, [])

  useEffect(() => {
    let active = true

    const bootstrapUser = async () => {
      try {
        const config = await apiClient.getCampusConfig()
        if (active) setDevBypassActive(Boolean(config.devBypassActive))
      } catch {
        // keep defaults when API is unavailable
      }

      try {
        const me = await apiClient.getMe()
        if (!active) return
        setUser({
          id: me.id,
          email: me.email,
          name: me.name || '',
          pictureUrl: me.pictureUrl || undefined,
        })
      } catch {
        if (!active) return
        const token = localStorage.getItem('token')
        if (token) {
          localStorage.removeItem('token')
          setUser(null)
        }
      } finally {
        if (active) setIsLoading(false)
      }
    }

    bootstrapUser()
    return () => {
      active = false
    }
  }, [setUser])

  const logout = useCallback(() => {
    localStorage.removeItem('token')
    setUser(null)
  }, [setUser])

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        logout,
        isAuthenticated: user !== null,
        isLoading,
        devBypassActive,
      }}
    >
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) throw new Error('useUser must be used within UserProvider')
  return context
}
