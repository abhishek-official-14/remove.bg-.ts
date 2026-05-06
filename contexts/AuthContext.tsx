'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { useSession, signIn, signOut } from 'next-auth/react'

interface User {
  id: string
  email: string
  name: string
  credits: number
  plan: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => Promise<void>
  updateCredits: (credits: number) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'loading') {
      setLoading(true)
    } else if (session?.user) {
      setUser({
        id: (session.user as any).id || '1',
        email: session.user.email || '',
        name: session.user.name || '',
        credits: (session.user as any).credits || 100,
        plan: (session.user as any).plan || 'free',
      })
      setLoading(false)
    } else {
      setUser(null)
      setLoading(false)
    }
  }, [session, status])

  const login = async (email: string, password: string) => {
    const result = await signIn('credentials', {
      redirect: false,
      email,
      password,
    })
    
    if (result?.error) {
      throw new Error(result.error)
    }
  }

  const register = async (email: string, password: string, name: string) => {
    const result = await signIn('credentials', {
      redirect: false,
      email,
      password,
      name,
    })
    
    if (result?.error) {
      throw new Error(result.error)
    }
  }

  const logout = async () => {
    await signOut({ redirect: false })
    setUser(null)
  }

  const updateCredits = (credits: number) => {
    if (user) {
      setUser({ ...user, credits: user.credits + credits })
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateCredits }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}