
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { GoogleLogin } from '@react-oauth/google'

import { googleLogin } from '../../services/auth/googleAuthService'
import { loginUser } from '../../services/auth/loginAuthService'
import { useAuth } from '../../context/authContext/useAuth'

import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
} from 'lucide-react'

function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [showPassword, setShowPassword] = useState(false)

  // Email and password login states
  const [loginIdentifier, setLoginIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [selectedRole, setSelectedRole] = useState('CUSTOMER')
  const [loginError, setLoginError] = useState('')
  const [isLoginLoading, setIsLoginLoading] = useState(false)

  // Google login states
  const [googleError, setGoogleError] = useState('')
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)

  // Redirect according to user role
  const redirectByRole = (user) => {
    if (user.role === 'ADMIN') {
      navigate('/admin/dashboard')
    } else if (user.role === 'AGENT') {
      navigate('/agent/dashboard')
    } else if (user.role === 'CUSTOMER') {
      navigate('/customer/dashboard')
    } else {
      throw new Error('Invalid user role.')
    }
  }

  // Email and password login
  const handleEmailLogin = async (event) => {
    event.preventDefault()

    setLoginError('')
    setIsLoginLoading(true)

    try {
      const response = await loginUser(
        {
          login_identifier: loginIdentifier.trim(),
          password,
        },
        selectedRole
      )

      const user =
        response.user ||
        response.admin ||
        response.agent ||
        response.customer

      if (!user) {
        throw new Error('User details were not returned by the server.')
      }

      login(response)
      redirectByRole(user)

    } catch (error) {
      console.error('Email login error:', error)
      setLoginError(error.message || 'Login failed. Please try again.')
    } finally {
      setIsLoginLoading(false)
    }
  }

  // Google login
  const handleGoogleSuccess = async (credentialResponse) => {
    setGoogleError('')
    setIsGoogleLoading(true)

    try {
      const googleToken = credentialResponse.credential

      if (!googleToken) {
        throw new Error('Google did not return an ID token.')
      }

      const response = await googleLogin(googleToken)

      const user = response.user

      if (!user) {
        throw new Error('User details were not returned by the server.')
      }

      login(response)
      redirectByRole(user)

    } catch (error) {
      console.error('Google login error:', error)
      setGoogleError(
        error.message || 'Google login failed. Please try again.'
      )
    } finally {
      setIsGoogleLoading(false)
    }
  }

  return (
    <main className="landing-environment login-environment relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#050B16] px-4 py-12">

      {/* Continuous Animated Background */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="login-dot-texture absolute inset-0" />

        {/* Floating White and Blue Light Orbs */}
        <div className="landing-light-orb landing-light-one absolute left-[8%] top-[8%] h-72 w-72 rounded-full bg-white/[0.12] blur-[110px]" />

        <div className="landing-light-orb landing-light-two absolute right-[5%] top-[22%] h-96 w-96 rounded-full bg-[#75B8FF]/15 blur-[130px]" />

        <div className="landing-light-orb landing-light-three absolute left-[38%] top-[48%] h-80 w-80 rounded-full bg-[#DCEBFF]/10 blur-[120px]" />

        <div className="landing-light-orb landing-light-four absolute right-[12%] top-[72%] h-72 w-72 rounded-full bg-white/[0.10] blur-[110px]" />

        <div className="landing-light-orb landing-light-five absolute left-[5%] top-[88%] h-80 w-80 rounded-full bg-[#287BFF]/15 blur-[120px]" />

        {/* Drifting White Particles */}
        <div className="landing-particle landing-particle-one absolute left-[15%] top-[12%]" />

        <div className="landing-particle landing-particle-two absolute left-[72%] top-[18%]" />

        <div className="landing-particle landing-particle-three absolute left-[45%] top-[32%]" />

        <div className="landing-particle landing-particle-four absolute left-[85%] top-[43%]" />

        <div className="landing-particle landing-particle-five absolute left-[22%] top-[55%]" />

        <div className="landing-particle landing-particle-six absolute left-[65%] top-[67%]" />

        <div className="landing-particle landing-particle-seven absolute left-[35%] top-[79%]" />

        <div className="landing-particle landing-particle-eight absolute left-[80%] top-[91%]" />

      </div>

      {/* Login Content */}
      <div className="relative z-10 w-full max-w-md">

        {/* Login Card */}
        <div className="relative overflow-hidden rounded-3xl border border-[#4B9DFF]/20 bg-[#0F1C31]/90 p-8 shadow-2xl backdrop-blur-xl sm:p-10">

          {/* Ambient Glow */}
          <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#4B9DFF]/10 blur-3xl" />

          {/* Header */}
          <div className="relative mb-8 text-center">

            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#4B9DFF]/40 bg-gradient-to-br from-[#4B9DFF] to-[#1763D8] shadow-lg shadow-[#4B9DFF]/20">
              <Sparkles size={30} className="text-[#050B16]" />
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white">
              Welcome <span className="text-[#4B9DFF]">Back</span>
            </h1>

            <p className="mt-3 text-sm text-[#C1D2E8]">
              Sign in to access your support workspace.
            </p>

          </div>

          {/* Login Form */}
          <form onSubmit={handleEmailLogin} className="relative space-y-6">

            {/* Google Authentication */}
            <div className="relative mb-7">

              <div className="flex justify-center rounded-xl border border-[#4B9DFF]/20 bg-[#14243A] p-3 transition duration-300 hover:border-[#4B9DFF]/50">

                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={() => {
                    setGoogleError(
                      'Google sign-in was unsuccessful. Please try again.'
                    )
                  }}
                  theme="filled_black"
                  size="large"
                  text="continue_with"
                  shape="rectangular"
                  logo_alignment="left"
                  width="320"
                />

              </div>

              {isGoogleLoading && (
                <p className="mt-3 text-center text-sm text-[#9CCBFF]">
                  Signing in with Google...
                </p>
              )}

              {googleError && (
                <p className="mt-3 text-center text-sm text-red-400">
                  {googleError}
                </p>
              )}

            </div>

            {/* Email Divider */}
            <div className="mb-7 flex items-center gap-4">

              <div className="h-px flex-1 bg-[#243A5C]" />

              <span className="text-xs font-medium tracking-widest text-[#91A8C5]">
                OR CONTINUE WITH EMAIL
              </span>

              <div className="h-px flex-1 bg-[#243A5C]" />

            </div>

            {/* Role Selection */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#9CCBFF]">
                Login As
              </label>

              <select
                value={selectedRole}
                onChange={(event) => setSelectedRole(event.target.value)}
                className="w-full rounded-xl border border-[#243A5C] bg-[#070F1D] px-4 py-4 text-sm text-white outline-none transition focus:border-[#4B9DFF]"
              >
                <option value="CUSTOMER">Customer</option>
                <option value="AGENT">Agent</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>

            {/* Email / Username */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#9CCBFF]">
                Email Address or Username
              </label>

              <div className="flex items-center rounded-xl border border-[#243A5C] bg-[#070F1D] px-4 transition focus-within:border-[#4B9DFF] focus-within:shadow-[0_0_15px_rgba(75,157,255,0.12)]">

                <Mail size={19} className="text-[#1C6FE8]" />

                <input
                  type="text"
                  value={loginIdentifier}
                  onChange={(event) => setLoginIdentifier(event.target.value)}
                  placeholder="Enter your email or username"
                  className="w-full bg-transparent px-3 py-4 text-sm text-white outline-none placeholder:text-[#91A8C5]"
                  autoComplete="username"
                  required
                />

              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#9CCBFF]">
                Password
              </label>

              <div className="flex items-center rounded-xl border border-[#243A5C] bg-[#070F1D] px-4 transition focus-within:border-[#4B9DFF] focus-within:shadow-[0_0_15px_rgba(75,157,255,0.12)]">

                <LockKeyhole size={19} className="text-[#1C6FE8]" />

                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  className="w-full bg-transparent px-3 py-4 text-sm text-white outline-none placeholder:text-[#91A8C5]"
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-[#91A8C5] transition hover:text-[#4B9DFF]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>

              </div>
            </div>

            {/* Forgot Password */}
            <div className="flex justify-end">

              <Link
                to="/forgot-password"
                className="text-sm text-[#4B9DFF] transition hover:text-[#9CCBFF]"
              >
                Forgot Password?
              </Link>

            </div>

            {/* Login Error */}
            {loginError && (
              <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-center text-sm text-red-400">
                {loginError}
              </p>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoginLoading}
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#4B9DFF] via-[#9CCBFF] to-[#1C6FE8] py-4 font-semibold text-[#050B16] shadow-lg shadow-[#4B9DFF]/10 transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(75,157,255,0.25)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoginLoading ? 'Signing In...' : 'Sign In'}

              {!isLoginLoading && (
                <ArrowRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1"
                />
              )}

            </button>

          </form>

          {/* Registration Link */}
          <div className="relative mt-8 border-t border-[#243A5C] pt-6 text-center">

            <p className="text-sm text-[#C1D2E8]">
              Don't have an account?{' '}
              <Link
                to="/register"
                className="font-semibold text-[#4B9DFF] transition hover:text-[#9CCBFF]"
              >
                Create Account
              </Link>
            </p>

          </div>

        </div>

        {/* Back to Home */}
        <div className="mt-6 text-center">

          <Link
            to="/"
            className="text-sm text-[#91A8C5] transition hover:text-[#4B9DFF]"
          >
            ← Back to Home
          </Link>

        </div>

      </div>
    </main>
  )
}

export default Login
