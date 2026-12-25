
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { GoogleLogin } from '@react-oauth/google'

import { registerCustomer } from '../../services/auth/registrationAuthService'
import { googleLogin } from '../../services/auth/googleAuthService'
import { useAuth } from '../../context/authContext/useAuth'

import {
  User,
  Mail,
  Phone,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
} from 'lucide-react'

function Register() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [formData, setFormData] = useState({
    username: '',
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
    password: '',
    confirm_password: '',
  })

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [googleError, setGoogleError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleRegister = async (event) => {
    event.preventDefault()

    setError('')
    setSuccess('')

    if (formData.password !== formData.confirm_password) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)

    try {
      const response = await registerCustomer(formData)

      setSuccess(
        response.message ||
        'Registration successful! Please check your email to verify your account.'
      )

      setFormData({
        username: '',
        first_name: '',
        last_name: '',
        email: '',
        phone_number: '',
        password: '',
        confirm_password: '',
      })

    } catch (error) {
      const errorData = error.response?.data

      if (errorData && typeof errorData === 'object') {
        const messages = Object.values(errorData).flat()
        setError(messages.join(' '))
      } else {
        setError(error.message || 'Registration failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSuccess = async (credentialResponse) => {
    setGoogleError('')
    setGoogleLoading(true)

    try {
      const googleToken = credentialResponse.credential

      if (!googleToken) {
        throw new Error('Google did not return an ID token.')
      }

      const response = await googleLogin(googleToken)

      login(response)

      const userRole = response.user.role

      if (userRole === 'ADMIN') {
        navigate('/admin/dashboard')
      } else if (userRole === 'AGENT') {
        navigate('/agent/dashboard')
      } else if (userRole === 'CUSTOMER') {
        navigate('/customer/dashboard')
      } else {
        throw new Error('Invalid user role.')
      }

    } catch (error) {
      console.error('Google registration error:', error)

      setGoogleError(
        error.message || 'Google signup failed. Please try again.'
      )
    } finally {
      setGoogleLoading(false)
    }
  }

  const inputClass =
    'w-full bg-transparent px-3 py-4 text-sm text-white outline-none placeholder:text-[#91A8C5]'

  const fieldClass =
    'flex items-center rounded-xl border border-[#243A5C] bg-[#070F1D] px-4 transition focus-within:border-[#4B9DFF] focus-within:shadow-[0_0_15px_rgba(75,157,255,0.12)]'

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-xl">

        {/* Registration Card */}
        <div className="relative overflow-hidden rounded-3xl border border-[#4B9DFF]/20 bg-[#0F1C31]/90 p-8 shadow-2xl backdrop-blur-xl sm:p-10">

          {/* Ambient Glow */}
          <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#4B9DFF]/10 blur-3xl" />

          {/* Header */}
          <div className="relative mb-8 text-center">

            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#4B9DFF]/40 bg-gradient-to-br from-[#4B9DFF] to-[#1763D8] shadow-lg shadow-[#4B9DFF]/20">
              <Sparkles size={30} className="text-[#050B16]" />
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white">
              Create Your <span className="text-[#4B9DFF]">Account</span>
            </h1>

            <p className="mt-3 text-sm text-[#C1D2E8]">
              Join our intelligent customer support platform.
            </p>

          </div>

          {/* Google Signup */}
          <div className="relative mb-7">

            <div className="flex justify-center rounded-xl border border-[#4B9DFF]/20 bg-[#14243A] p-3 transition duration-300 hover:border-[#4B9DFF]/50">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => {
                  setGoogleError(
                    'Google signup was unsuccessful. Please try again.'
                  )
                }}
                theme="filled_black"
                size="large"
                text="signup_with"
                shape="rectangular"
                logo_alignment="left"
                width="320"
              />
            </div>

            {googleLoading && (
              <p className="mt-3 text-center text-sm text-[#9CCBFF]">
                Creating your account with Google...
              </p>
            )}

            {googleError && (
              <p className="mt-3 text-center text-sm text-red-400">
                {googleError}
              </p>
            )}

          </div>

          {/* Divider */}
          <div className="mb-7 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#243A5C]" />

            <span className="text-xs font-medium tracking-widest text-[#91A8C5]">
              OR REGISTER WITH EMAIL
            </span>

            <div className="h-px flex-1 bg-[#243A5C]" />
          </div>

          {/* Registration Form */}
          <form onSubmit={handleRegister} className="relative space-y-5">

            {/* Username */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#9CCBFF]">
                Username
              </label>

              <div className={fieldClass}>
                <User size={19} className="shrink-0 text-[#1C6FE8]" />

                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Choose a username"
                  className={inputClass}
                  maxLength={150}
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            {/* First Name and Last Name */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-medium text-[#9CCBFF]">
                  First Name
                </label>

                <div className={fieldClass}>
                  <User size={19} className="shrink-0 text-[#1C6FE8]" />

                  <input
                    type="text"
                    name="first_name"
                    value={formData.first_name}
                    onChange={handleChange}
                    placeholder="First name"
                    className={inputClass}
                    maxLength={150}
                    autoComplete="given-name"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#9CCBFF]">
                  Last Name
                </label>

                <div className={fieldClass}>
                  <User size={19} className="shrink-0 text-[#1C6FE8]" />

                  <input
                    type="text"
                    name="last_name"
                    value={formData.last_name}
                    onChange={handleChange}
                    placeholder="Last name"
                    className={inputClass}
                    maxLength={150}
                    autoComplete="family-name"
                    required
                  />
                </div>
              </div>

            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#9CCBFF]">
                Email Address
              </label>

              <div className={fieldClass}>
                <Mail size={19} className="shrink-0 text-[#1C6FE8]" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  className={inputClass}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* Phone Number */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#9CCBFF]">
                Phone Number <span className="text-[#91A8C5]">(Optional)</span>
              </label>

              <div className={fieldClass}>
                <Phone size={19} className="shrink-0 text-[#1C6FE8]" />

                <input
                  type="tel"
                  name="phone_number"
                  value={formData.phone_number}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className={inputClass}
                  maxLength={15}
                  autoComplete="tel"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#9CCBFF]">
                Password
              </label>

              <div className={fieldClass}>
                <LockKeyhole size={19} className="shrink-0 text-[#1C6FE8]" />

                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  className={inputClass}
                  autoComplete="new-password"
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

            {/* Confirm Password */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#9CCBFF]">
                Confirm Password
              </label>

              <div className={fieldClass}>
                <LockKeyhole size={19} className="shrink-0 text-[#1C6FE8]" />

                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirm_password"
                  value={formData.confirm_password}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  className={inputClass}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="text-[#91A8C5] transition hover:text-[#4B9DFF]"
                  aria-label={
                    showConfirmPassword
                      ? 'Hide confirm password'
                      : 'Show confirm password'
                  }
                >
                  {showConfirmPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm leading-6 text-red-400"
              >
                {error}
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div
                role="status"
                className="rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm leading-6 text-green-400"
              >
                {success}
              </div>
            )}

            {/* Register Button */}
            <button
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#4B9DFF] via-[#9CCBFF] to-[#1C6FE8] py-4 font-semibold text-[#050B16] shadow-lg shadow-[#4B9DFF]/10 transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(75,157,255,0.25)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Creating Account...' : 'Create Account'}

              {!loading && (
                <ArrowRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1"
                />
              )}
            </button>

          </form>

          {/* Login Link */}
          <div className="relative mt-8 border-t border-[#243A5C] pt-6 text-center">

            <p className="text-sm text-[#C1D2E8]">
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-semibold text-[#4B9DFF] transition hover:text-[#9CCBFF]"
              >
                Sign In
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
    </div>
  )
}

export default Register
