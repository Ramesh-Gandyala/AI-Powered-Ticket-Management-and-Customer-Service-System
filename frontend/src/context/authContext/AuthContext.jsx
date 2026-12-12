
import { useState } from 'react'
import AuthContext from './AuthContext'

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
      user:
        response.user ||
        response.admin ||
        response.agent ||
        response.customer,

      accessToken:
        response.tokens?.access ||
        response.access,

      refreshToken:
        response.tokens?.refresh ||
        response.refresh,
    }

    if (!authData.user || !authData.accessToken) {
      throw new Error('Invalid authentication response from server.')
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

export default AuthProvider
