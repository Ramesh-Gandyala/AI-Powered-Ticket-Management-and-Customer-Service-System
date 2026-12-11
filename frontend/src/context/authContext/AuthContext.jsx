
import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

function AuthProvider({ children }) {

  const [auth, setAuth] = useState(() => {
    const storedAuth = sessionStorage.getItem('tms_auth')

    if (storedAuth) {
      try {
        return JSON.parse(storedAuth)
      } catch {
        sessionStorage.removeItem('tms_auth')
      }
    }

    return {
      user: null,
      accessToken: null,
      refreshToken: null,
    }
  })

  // Store authenticated user and JWT tokens
  const login = (response) => {
    const authData = {
      user: response.user,
      accessToken: response.tokens.access,
      refreshToken: response.tokens.refresh,
    }

    sessionStorage.setItem('tms_auth', JSON.stringify(authData))
    setAuth(authData)
  }

  // Clear authentication data
  const logout = () => {
    sessionStorage.removeItem('tms_auth')

    setAuth({
      user: null,
      accessToken: null,
      refreshToken: null,
    })
  }

  const isAuthenticated = Boolean(auth.accessToken)

  return (
    <AuthContext.Provider
      value={{
        user: auth.user,
        accessToken: auth.accessToken,
        refreshToken: auth.refreshToken,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook to access authentication state
export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }

  return context
}

export default AuthProvider
