import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Button } from '@/shared/components/ui/button'
import { useUser } from '@/shared/contexts/UserContext'
import { useTheme } from '@/shared/contexts/ThemeContext'
import { useLoginModal } from '@/shared/contexts/LoginModalContext'
import { Moon, Sun, LogIn, LogOut } from 'lucide-react'
import { useEffect, useState } from 'react'
import { apiClient } from '@/features/marketplace/api/api'
import Logo from '@/shared/components/Logo'

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout, devBypassActive } = useUser()
  const { theme, toggleTheme } = useTheme()
  const { openLoginModal } = useLoginModal()
  const [campusName, setCampusName] = useState('CampusCommons')

  useEffect(() => {
    apiClient
      .getCampusConfig()
      .then((cfg) => setCampusName(cfg.campusName || 'CampusCommons'))
      .catch(() => {})
  }, [])

  const nav = [
    { path: '/', label: 'Home' },
    { path: '/listings', label: 'Listings' },
    { path: '/listings/new', label: 'Create Listing' },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Logo title={`${campusName} Starter`} />
            <nav className="flex items-center gap-2">
              {nav.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`rounded px-2.5 py-1.5 text-sm ${
                    location.pathname === item.path
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={toggleTheme}>
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            {user ? (
              <>
                <span className="text-xs text-muted-foreground hidden sm:inline">{user.email}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    logout()
                    navigate('/')
                  }}
                >
                  <LogOut className="h-4 w-4 mr-1" />
                  Logout
                </Button>
              </>
            ) : devBypassActive ? (
              <span className="text-xs rounded border border-border px-2 py-1 text-muted-foreground">Dev Mode</span>
            ) : (
              <Button variant="default" size="sm" onClick={openLoginModal}>
                <LogIn className="h-4 w-4 mr-1" />
                Login
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto max-w-6xl px-4 py-6 w-full">{children}</main>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-3 text-xs text-muted-foreground">
          {campusName} Starter • Google OAuth + Domain Allowlist • AWS Free-Tier Friendly
        </div>
      </footer>
    </div>
  )
}
