
import { apiRequest } from '../api/api'

export async function loginUser(loginData, role) {
  const loginEndpoints = {
    ADMIN: '/auth/admin/login/',
    AGENT: '/auth/agent/login/',
    CUSTOMER: '/auth/customer/login/',
  }

  const endpoint = loginEndpoints[role]

  if (!endpoint) {
    throw new Error('Invalid user role selected.')
  }

  const response = await apiRequest(endpoint, {
    method: 'POST',
    body: JSON.stringify(loginData),
  })

  return response
}
