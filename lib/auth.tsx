"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import type { Role } from "./types"

interface User {
  id: string
  name: string
  email: string
  role: Role
}

interface AuthContextType {
  user: User | null
  login: (email: string, role: Role) => Promise<void>
  signup: (name: string, email: string, role: Role) => Promise<void>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const savedUser = localStorage.getItem("his_user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, role: Role) => {
    const user: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: email.split("@")[0],
      email,
      role,
    }
    setUser(user)
    localStorage.setItem("his_user", JSON.stringify(user))
    router.push("/")
  }

  const signup = async (name: string, email: string, role: Role) => {
    const user: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      role,
    }
    setUser(user)
    localStorage.setItem("his_user", JSON.stringify(user))
    router.push("/")
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("his_user")
    router.push("/login")
  }

  return <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
