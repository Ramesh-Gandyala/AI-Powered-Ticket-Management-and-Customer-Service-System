
import { apiRequest } from '../api/api'

export async function registerCustomer(customerData) {
  const response = await apiRequest(
    '/auth/customer/register/',
    {
      method: 'POST',
      body: JSON.stringify(customerData),
    }
  )

  return response
}
