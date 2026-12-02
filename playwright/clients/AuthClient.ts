import { type APIRequestContext, expect } from '@playwright/test'

export class AuthClient {
  static async login(request: APIRequestContext, email: string, password: string) {
    const response = await request.post('/api/auth/login', {
      data: { email, password },
    })

    await expect(response).toBeOK()
  }
}
