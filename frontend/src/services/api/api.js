
const API_BASE_URL = 'http://127.0.0.1:8000/api/v1'

export async function apiRequest(endpoint, options = {}, requiresAuth = false) {
  // Get stored authentication details
  const storedAuth = sessionStorage.getItem('tms_auth')

  let accessToken = null

  if (storedAuth) {
    try {
      const authData = JSON.parse(storedAuth)
      accessToken = authData.accessToken
    } catch {
      sessionStorage.removeItem('tms_auth')
    }
  }

  // Prepare request headers
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  }

  // Attach JWT token when authentication is required
  if (requiresAuth && accessToken) {
    headers.Authorization = `Bearer ${accessToken}`
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(
      data.message ||
      data.errors?.token?.[0] ||
      data.detail ||
      'Something went wrong. Please try again.'
    )
  }

  return data
}
