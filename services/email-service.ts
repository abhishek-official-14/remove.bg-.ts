'use client'

interface EmailOptions {
  to: string
  subject: string
  template: string
  data?: Record<string, any>
}

class EmailService {
  async sendWelcomeEmail(email: string, name: string): Promise<void> {
    const response = await fetch('/api/email/send-welcome', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, name }),
    })

    if (!response.ok) {
      throw new Error('Failed to send welcome email')
    }
  }

  async sendPasswordResetEmail(email: string, resetToken: string): Promise<void> {
    const response = await fetch('/api/email/send-password-reset', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, resetToken }),
    })

    if (!response.ok) {
      throw new Error('Failed to send password reset email')
    }
  }

  async sendCreditsLowEmail(email: string, remainingCredits: number): Promise<void> {
    const response = await fetch('/api/email/send-credits-low', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, remainingCredits }),
    })

    if (!response.ok) {
      throw new Error('Failed to send credits low email')
    }
  }

  async sendProcessingCompleteEmail(email: string, imageCount: number): Promise<void> {
    const response = await fetch('/api/email/send-processing-complete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, imageCount }),
    })

    if (!response.ok) {
      throw new Error('Failed to send processing complete email')
    }
  }
}

export const emailService = new EmailService()
Missing Feature Component