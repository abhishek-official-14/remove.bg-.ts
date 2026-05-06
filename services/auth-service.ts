'use client'

interface LoginCredentials {
  email: string
  password: string
}

interface RegisterData {
  name: string
  email: string
  password: string
}

class AuthService {
  async login(credentials: LoginCredentials): Promise<any> {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    })

    if (!response.ok) {
      throw new Error('Login failed')
    }

    return response.json()
  }

  async register(data: RegisterData): Promise<any> {
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      throw new Error('Registration failed')
    }

    return response.json()
  }

  async logout(): Promise<void> {
    await fetch('/api/auth/logout', { method: 'POST' })
  }

  async getCurrentUser(): Promise<any> {
    const response = await fetch('/api/auth/me')
    if (!response.ok) {
      return null
    }
    return response.json()
  }

  async resetPassword(email: string): Promise<void> {
    const response = await fetch('/api/auth/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    })

    if (!response.ok) {
      throw new Error('Password reset failed')
    }
  }
}

export const authService = new AuthService()