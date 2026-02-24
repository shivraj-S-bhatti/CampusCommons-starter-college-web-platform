import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './dialog'
import { Button } from './button'
import { Mail } from 'lucide-react'
import { useLoginModal } from '@/shared/contexts/LoginModalContext'
import { useUser } from '@/shared/contexts/UserContext'

export function LoginModal() {
  const { isOpen, closeLoginModal } = useLoginModal()
  const { devBypassActive } = useUser()

  const handleGoogleLogin = () => {
    const base = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'
    window.location.href = `${base}/oauth2/authorization/google`
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && closeLoginModal()}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle className="text-xl text-center">Sign in to CampusCommons</DialogTitle>
          <DialogDescription className="text-center">
            Use your university email. Access is controlled by the domain allowlist.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 pt-2">
          {devBypassActive ? (
            <p className="text-center text-sm text-muted-foreground">
              Dev mode is active because Google keys are not configured. Auth is bypassed for local testing.
            </p>
          ) : (
            <>
              <Button onClick={handleGoogleLogin} className="w-full" size="lg">
                <Mail className="h-4 w-4 mr-2" />
                Continue with Google
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                Configured via ALLOWED_EMAIL_DOMAINS on the API.
              </p>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
