
import { apiRequest } from '../api/api'

export async function googleLogin(token) {
  const response = await apiRequest('/auth/google/login/', {
    method: 'POST',
    body: JSON.stringify({
      token: token,
    }),
  })

  return response
}
