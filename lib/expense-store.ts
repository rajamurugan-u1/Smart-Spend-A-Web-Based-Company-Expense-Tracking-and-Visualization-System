import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface Expense {
  id: string
  employee: string
  department: string
  category: string
  amount: number
  date: string
  description: string
}

interface ExpenseState {
  expenses: Expense[]
  addExpense: (expense: Expense) => void
  removeExpense: (id: string) => void
}

// Sample data to demonstrate the system
const sampleExpenses: Expense[] = [
  {
    id: "1",
    employee: "Sarah Johnson",
    department: "Marketing",
    category: "Advertising",
    amount: 5000,
    date: "2024-01-15",
    description: "Q1 digital campaign",
  },
  {
    id: "2",
    employee: "Mike Chen",
    department: "IT",
    category: "Software",
    amount: 2500,
    date: "2024-01-20",
    description: "Annual licenses",
  },
  {
    id: "3",
    employee: "Emily Davis",
    department: "Sales",
    category: "Travel",
    amount: 1200,
    date: "2024-02-05",
    description: "Client meeting in NYC",
  },
  {
    id: "4",
    employee: "David Wilson",
    department: "Operations",
    category: "Supplies",
    amount: 800,
    date: "2024-02-10",
    description: "Office supplies",
  },
  {
    id: "5",
    employee: "Lisa Martinez",
    department: "Marketing",
    category: "Events",
    amount: 3500,
    date: "2024-02-15",
    description: "Trade show booth",
  },
  {
    id: "6",
    employee: "Tom Anderson",
    department: "IT",
    category: "Equipment",
    amount: 4200,
    date: "2024-03-01",
    description: "New laptops",
  },
  {
    id: "7",
    employee: "Rachel Kim",
    department: "HR",
    category: "Training",
    amount: 1500,
    date: "2024-03-10",
    description: "Team workshop",
  },
  {
    id: "8",
    employee: "James Brown",
    department: "Sales",
    category: "Entertainment",
    amount: 600,
    date: "2024-03-15",
    description: "Client dinner",
  },
]

export const useExpenseStore = create<ExpenseState>()(
  persist(
    (set) => ({
      expenses: sampleExpenses,
      addExpense: (expense) => set((state) => ({ expenses: [...state.expenses, expense] })),
      removeExpense: (id) =>
        set((state) => ({
          expenses: state.expenses.filter((exp) => exp.id !== id),
        })),
    }),
    {
      name: "expense-storage",
    },
  ),
)
