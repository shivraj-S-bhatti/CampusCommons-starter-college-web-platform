import { createContext, useContext, useState, ReactNode } from 'react'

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

  const setUser = (next: User | null) => {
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
  }

  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
  }

  return (
    <UserContext.Provider value={{ user, setUser, logout, isAuthenticated: user !== null }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) throw new Error('useUser must be used within UserProvider')
  return context
}
