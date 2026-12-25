
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { GoogleLogin } from '@react-oauth/google'

import { googleLogin } from '../../services/auth/googleAuthService'
import { loginUser } from '../../services/auth/loginAuthService'
import { registerCustomer } from '../../services/auth/registrationAuthService'
import { useAuth } from '../../context/authContext/useAuth'

import './AuthPage.css'
import DotNetwork from '../../components/common/DotNetwork'

const COPY = {
  login: {
    title: 'Welcome back',
    tag: 'YOUR SUPPORT WORKSPACE, IN ONE PLACE',
    text: 'Pick up where you left off. Your queries, tickets and progress are right where you left them.',
  },
  signup: {
    title: 'Hello, friend',
    tag: 'START YOUR FIRST SUPPORT QUERY',
    text: 'Create your account and get help faster with AI-assisted support. Setup takes about a minute.',
  },
}

const EMPTY_SIGNUP = {
  username: '',
  first_name: '',
  last_name: '',
  email: '',
  phone_number: '',
  password: '',
  confirm_password: '',
}

const clamp = (v) => Math.max(0, Math.min(1, v))
const lerp = (a, b, t) => a + (b - a) * t
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

const modeFromPath = (path) => (path.startsWith('/register') ? 'signup' : 'login')

function AuthPage({ initialMode = 'login' }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()

  const [pos, setPos] = useState(initialMode)
  const [view, setView] = useState(initialMode)
  const [formOn, setFormOn] = useState(true)
  const [fading, setFading] = useState(false)

  const [loginIdentifier, setLoginIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [selectedRole, setSelectedRole] = useState('CUSTOMER')
  const [showPassword, setShowPassword] = useState(false)
  const [loginError, setLoginError] = useState('')
  const [isLoginLoading, setIsLoginLoading] = useState(false)

  const [formData, setFormData] = useState(EMPTY_SIGNUP)
  const [showSignupPassword, setShowSignupPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [signupError, setSignupError] = useState('')
  const [signupSuccess, setSignupSuccess] = useState('')
  const [isSignupLoading, setIsSignupLoading] = useState(false)

  const [googleError, setGoogleError] = useState('')
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)

  const pathRef = useRef(null)
  const sim = useRef({ settled: initialMode, anim: null, busy: false, timers: [] })

  /* ---------- liquid panel drawing ---------- */
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0

    const draw = (now) => {
      const s = sim.current
      const n = 40
      const R = []
      const L = []
      let t = 0
      let dir = 0

      if (s.anim) {
        t = clamp((now - s.anim.start) / s.anim.dur)
        dir = s.anim.dir
      }

      for (let i = 0; i <= n; i++) {
        const y = (i / n) * 100
        const skew = (0.1 * y) / 100

        const wR =
          40 +
          5 * Math.sin(y * 0.045 + now * 0.0012) +
          3 * Math.sin(y * 0.11 - now * 0.0017) +
          3 * Math.sin((y / 100) * Math.PI) * Math.cos(now * 0.0009)

        const wL =
          60 -
          (5 * Math.sin(y * 0.05 + now * 0.0013 + 1) +
            3 * Math.sin(y * 0.1 - now * 0.0016) +
            3 * Math.sin((y / 100) * Math.PI) * Math.cos(now * 0.001))

        let pR
        let pL
        let bulge = 0

        if (!s.anim) {
          pR = pL = s.settled === 'signup' ? 1 : 0
        } else {
          const ty = clamp(t * 1.1 - skew)
          const lead = ease(clamp(ty / 0.88))
          const trail = ease(clamp((ty - 0.1) / 0.9))

          if (dir > 0) {
            pR = lead
            pL = trail
          } else {
            pL = 1 - lead
            pR = 1 - trail
          }

          bulge =
            Math.sin(Math.PI * lead) *
            3.5 *
            Math.sin(y * 0.09 + now * 0.004) *
            (dir > 0 ? 1 : -1)
        }

        R.push([lerp(wR, 106, pR) + (dir > 0 ? bulge : bulge * 0.5), y])
        L.push([lerp(-6, wL, pL) + (dir < 0 ? bulge : bulge * 0.5), y])
      }

      let d = `M${L[0][0].toFixed(2)},0`

      R.forEach((p) => {
        d += ` L${p[0].toFixed(2)},${p[1].toFixed(2)}`
      })

      for (let j = L.length - 1; j >= 0; j--) {
        d += ` L${L[j][0].toFixed(2)},${L[j][1].toFixed(2)}`
      }

      pathRef.current?.setAttribute('d', `${d} Z`)
    }

    draw(0)

    if (!reduce) {
      const loop = (t) => {
        draw(t)
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
    }

    const timers = sim.current.timers

    return () => {
      cancelAnimationFrame(raf)
      timers.forEach(clearTimeout)
    }
  }, [])

  /* ---------- switching between sign in / create account ---------- */
  const switchMode = useCallback((next, updateUrl = true) => {
    const s = sim.current

    if (s.busy || next === s.settled) return

    s.busy = true

    setLoginError('')
    setSignupError('')
    setSignupSuccess('')
    setGoogleError('')

    if (updateUrl) {
      window.history.replaceState(null, '', next === 'login' ? '/login' : '/register')
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduce) {
      s.settled = next
      setPos(next)
      setView(next)
      s.busy = false
      return
    }

    setFormOn(false)
    setFading(true)
    setPos(next)

    s.anim = {
      start: performance.now(),
      dur: 1300,
      dir: next === 'signup' ? 1 : -1,
    }

    s.timers.push(
      setTimeout(() => {
        setView(next)
        setFading(false)
      }, 780),
      setTimeout(() => setFormOn(true), 920),
      setTimeout(() => {
        s.settled = next
        s.anim = null
        s.busy = false
      }, 1320),
    )
  }, [])

  useEffect(() => {
    const id = setTimeout(() => switchMode(modeFromPath(location.pathname), false), 0)
    return () => clearTimeout(id)
  }, [location.pathname, switchMode])

  /* ---------- authentication ---------- */
  const redirectByRole = (user) => {
    if (user.role === 'ADMIN') navigate('/admin/dashboard')
    else if (user.role === 'AGENT') navigate('/agent/dashboard')
    else if (user.role === 'CUSTOMER') navigate('/customer/dashboard')
    else throw new Error('Invalid user role.')
  }

  const handleEmailLogin = async (event) => {
    event.preventDefault()
    setLoginError('')
    setIsLoginLoading(true)

    try {
      const response = await loginUser(
        { login_identifier: loginIdentifier.trim(), password },
        selectedRole,
      )

      const user = response.user || response.admin || response.agent || response.customer

      if (!user) throw new Error('User details were not returned by the server.')

      login(response)
      redirectByRole(user)
    } catch (error) {
      console.error('Email login error:', error)
      setLoginError(error.message || 'Login failed. Please try again.')
    } finally {
      setIsLoginLoading(false)
    }
  }

  const handleSignupChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleRegister = async (event) => {
    event.preventDefault()
    setSignupError('')
    setSignupSuccess('')

    if (formData.password !== formData.confirm_password) {
      setSignupError('Passwords do not match.')
      return
    }

    setIsSignupLoading(true)

    try {
      const response = await registerCustomer(formData)

      setSignupSuccess(
        response.message ||
          'Registration successful! Please check your email to verify your account.',
      )

      setFormData(EMPTY_SIGNUP)
    } catch (error) {
      const errorData = error.response?.data

      if (errorData && typeof errorData === 'object') {
        setSignupError(Object.values(errorData).flat().join(' '))
      } else {
        setSignupError(error.message || 'Registration failed. Please try again.')
      }
    } finally {
      setIsSignupLoading(false)
    }
  }

  const handleGoogleSuccess = async (credentialResponse) => {
    setGoogleError('')
    setIsGoogleLoading(true)

    try {
      const googleToken = credentialResponse.credential

      if (!googleToken) throw new Error('Google did not return an ID token.')

      const response = await googleLogin(googleToken)
      const user = response.user

      if (!user) throw new Error('User details were not returned by the server.')

      login(response)
      redirectByRole(user)
    } catch (error) {
      console.error('Google login error:', error)
      setGoogleError(error.message || 'Google sign-in failed. Please try again.')
    } finally {
      setIsGoogleLoading(false)
    }
  }

  const googleBlock = (text) => (
    <div className="lq-google" style={{ '--i': 7 }}>
      <GoogleLogin
        onSuccess={handleGoogleSuccess}
        onError={() => setGoogleError('Google sign-in was unsuccessful. Please try again.')}
        theme="outline"
        size="large"
        text={text}
        shape="rectangular"
        logo_alignment="left"
        width="320"
      />

      {isGoogleLoading && <p className="lq-note">Signing in with Google...</p>}
      {googleError && <p className="lq-msg lq-bad">{googleError}</p>}
    </div>
  )

  const copy = COPY[view]

  return (
    <div className="lq lq-theme">
      <DotNetwork />

      <div className="lq-wrap" style={{ position: 'relative', zIndex: 2 }}>
        <main className="lq-card" data-mode={view} data-pos={pos}>
          <svg className="lq-bg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="lq-pg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#2a5fd6" />
                <stop offset="1" stopColor="#0f338f" />
              </linearGradient>
            </defs>
            <path ref={pathRef} fill="url(#lq-pg)" />
          </svg>

          <section className="lq-panel">
            <span className="lq-sphere lq-s1" />
            <span className="lq-sphere lq-s2" />
            <span className="lq-sphere lq-s3" />

            <div className={`lq-pc${fading ? ' out' : ''}`}>
              <div className="lq-logo"><i />TMS Support </div>

              <div className="lq-copy">
                <h2>{copy.title}</h2>
                <div className="lq-tag">{copy.tag}</div>
                <p>{copy.text}</p>
              </div>
            </div>
          </section>

          {/* Sign in */}
          <form
            className={`lq-form lq-login${view === 'login' && formOn ? ' on' : ''}`}
            onSubmit={handleEmailLogin}
          >
            <h1 style={{ '--i': 0 }}>Sign in</h1>
            <p className="lq-sub" style={{ '--i': 1 }}>
              Sign in to access your support workspace.
            </p>

            <div className="lq-f" style={{ '--i': 2 }}>
              <label htmlFor="lq-role">Login as</label>
              <select
                id="lq-role"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
              >
                <option value="CUSTOMER">Customer</option>
                <option value="AGENT">Agent</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>

            <div className="lq-f" style={{ '--i': 3 }}>
              <label htmlFor="lq-id">Email address or username</label>
              <input
                id="lq-id"
                type="text"
                value={loginIdentifier}
                onChange={(e) => setLoginIdentifier(e.target.value)}
                placeholder="Enter your email or username"
                autoComplete="username"
                required
              />
            </div>

            <div className="lq-f" style={{ '--i': 4 }}>
              <label htmlFor="lq-pw">Password</label>
              <input
                id="lq-pw"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="lq-eye"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            <div className="lq-row" style={{ '--i': 5 }}>
              <Link to="/forgot-password">Forgot password?</Link>
            </div>

            {loginError && <p className="lq-msg lq-bad">{loginError}</p>}

            <button className="lq-btn lq-primary" disabled={isLoginLoading} style={{ '--i': 6 }}>
              {isLoginLoading ? 'Signing in...' : 'Sign in'}
            </button>

            <div className="lq-or" style={{ '--i': 6 }}>or</div>

            {googleBlock('continue_with')}

            <div className="lq-switch" style={{ '--i': 8 }}>
              New here? <button type="button" onClick={() => switchMode('signup')}>Create an account</button>
            </div>
          </form>

          {/* Create account */}
          <form
            className={`lq-form lq-signup${view === 'signup' && formOn ? ' on' : ''}`}
            onSubmit={handleRegister}
          >
            <h1 style={{ '--i': 0 }}>Create account</h1>
            <p className="lq-sub" style={{ '--i': 1 }}>
              Join our intelligent customer support platform.
            </p>

            <div className="lq-grid" style={{ '--i': 2 }}>
              <div className="lq-f">
                <label htmlFor="lq-fn">First name</label>
                <input
                  id="lq-fn"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleSignupChange}
                  placeholder="First name"
                  autoComplete="given-name"
                  required
                />
              </div>

              <div className="lq-f">
                <label htmlFor="lq-ln">Last name</label>
                <input
                  id="lq-ln"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleSignupChange}
                  placeholder="Last name"
                  autoComplete="family-name"
                  required
                />
              </div>
            </div>

            <div className="lq-grid" style={{ '--i': 3 }}>
              <div className="lq-f">
                <label htmlFor="lq-un">Username</label>
                <input
                  id="lq-un"
                  name="username"
                  value={formData.username}
                  onChange={handleSignupChange}
                  placeholder="Choose a username"
                  autoComplete="username"
                  required
                />
              </div>

              <div className="lq-f">
                <label htmlFor="lq-ph">Phone number</label>
                <input
                  id="lq-ph"
                  name="phone_number"
                  type="tel"
                  value={formData.phone_number}
                  onChange={handleSignupChange}
                  placeholder="Phone number"
                  autoComplete="tel"
                />
              </div>
            </div>

            <div className="lq-f" style={{ '--i': 4 }}>
              <label htmlFor="lq-em">Email address</label>
              <input
                id="lq-em"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleSignupChange}
                placeholder="Enter your email address"
                autoComplete="email"
                required
              />
            </div>

            <div className="lq-grid" style={{ '--i': 5 }}>
              <div className="lq-f">
                <label htmlFor="lq-sp">Password</label>
                <input
                  id="lq-sp"
                  name="password"
                  type={showSignupPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleSignupChange}
                  placeholder="Create a password"
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  className="lq-eye"
                  onClick={() => setShowSignupPassword(!showSignupPassword)}
                  aria-label={showSignupPassword ? 'Hide password' : 'Show password'}
                >
                  {showSignupPassword ? 'Hide' : 'Show'}
                </button>
              </div>

              <div className="lq-f">
                <label htmlFor="lq-cp">Confirm password</label>
                <input
                  id="lq-cp"
                  name="confirm_password"
                  type={showConfirm ? 'text' : 'password'}
                  value={formData.confirm_password}
                  onChange={handleSignupChange}
                  placeholder="Confirm password"
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  className="lq-eye"
                  onClick={() => setShowConfirm(!showConfirm)}
                  aria-label={showConfirm ? 'Hide password' : 'Show password'}
                >
                  {showConfirm ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {signupError && <p className="lq-msg lq-bad">{signupError}</p>}
            {signupSuccess && <p className="lq-msg lq-good">{signupSuccess}</p>}

            <button className="lq-btn lq-primary" disabled={isSignupLoading} style={{ '--i': 6 }}>
              {isSignupLoading ? 'Creating account...' : 'Create account'}
            </button>

            <div className="lq-or" style={{ '--i': 6 }}>or</div>

            {googleBlock('signup_with')}

            <div className="lq-switch" style={{ '--i': 8 }}>
              Already have an account? <button type="button" onClick={() => switchMode('login')}>Sign in</button>
            </div>
          </form>
        </main>

        <div className="lq-home">
          <Link to="/">← Back to Home</Link>
        </div>
      </div>
    </div>
  )
}

export default AuthPage
