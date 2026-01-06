import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface Employee {
  id: string
  name: string
  email: string
  password: string
  department: string
}

interface AuthState {
  currentUser: Employee | null
  isAuthenticated: boolean
  login: (email: string, password: string) => boolean
  logout: () => void
}

// Demo employees for testing
const demoEmployees: Employee[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah@company.com",
    password: "password123",
    department: "Marketing",
  },
  {
    id: "2",
    name: "Mike Chen",
    email: "mike@company.com",
    password: "password123",
    department: "IT",
  },
  {
    id: "3",
    name: "Emily Davis",
    email: "emily@company.com",
    password: "password123",
    department: "Sales",
  },
]

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      currentUser: null,
      isAuthenticated: false,
      login: (email, password) => {
        const employee = demoEmployees.find((emp) => emp.email === email && emp.password === password)
        if (employee) {
          set({ currentUser: employee, isAuthenticated: true })
          return true
        }
        return false
      },
      logout: () => set({ currentUser: null, isAuthenticated: false }),
    }),
    {
      name: "auth-storage",
    },
  ),
)
