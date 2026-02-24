import { Navigate, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from '@/shared/contexts/ThemeContext'
import { UserProvider } from '@/shared/contexts/UserContext'
import { LoginModalProvider } from '@/shared/contexts/LoginModalContext'
import { LoginModal } from '@/shared/components/ui/login-modal'
import { Toaster } from '@/shared/components/ui/toaster'
import Layout from '@/shared/components/Layout'
import ProtectedRoute from '@/shared/components/ProtectedRoute'
import { ErrorBoundary } from '@/shared/components/ErrorBoundary'
import OAuthSuccessPage from '@/pages/OAuthSuccessPage'
import HomePage from '@/features/starter/pages/HomePage'
import ListingsPage from '@/features/starter/pages/ListingsPage'
import ListingEditorPage from '@/features/starter/pages/ListingEditorPage'

function App() {
  return (
    <UserProvider>
      <ThemeProvider>
        <LoginModalProvider>
          <Layout>
            <ErrorBoundary>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/listings" element={<ListingsPage />} />
                <Route
                  path="/listings/new"
                  element={
                    <ProtectedRoute>
                      <ListingEditorPage mode="create" />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/listings/:id/edit"
                  element={
                    <ProtectedRoute>
                      <ListingEditorPage mode="edit" />
                    </ProtectedRoute>
                  }
                />
                <Route path="/auth/success" element={<OAuthSuccessPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </ErrorBoundary>
            <LoginModal />
            <Toaster />
          </Layout>
        </LoginModalProvider>
      </ThemeProvider>
    </UserProvider>
  )
}

export default App
