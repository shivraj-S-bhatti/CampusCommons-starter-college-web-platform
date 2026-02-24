import { Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useUser } from '@/shared/contexts/UserContext'
import { useLoginModal } from '@/shared/contexts/LoginModalContext'

interface ProtectedRouteProps {
  children: React.ReactNode
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, devBypassActive } = useUser()
  const { openLoginModal } = useLoginModal()

  useEffect(() => {
    if (!isLoading && !isAuthenticated && !devBypassActive) openLoginModal()
  }, [devBypassActive, isAuthenticated, isLoading, openLoginModal])

  if (isLoading) {
    return <div className="p-4 text-sm text-muted-foreground">Loading session...</div>
  }

  if (devBypassActive) {
    return <>{children}</>
  }

  if (!isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}
