"use client"

import { useState } from "react"
import { useAuthStore } from "@/lib/auth-store"
import { LoginForm } from "@/components/login-form"
import { DashboardView } from "@/components/dashboard-view"
import { ExpenseForm } from "@/components/expense-form"
import { ExpenseList } from "@/components/expense-list"
import { Button } from "@/components/ui/button"
import { BarChart3, PlusCircle, List, LogOut } from "lucide-react"

type View = "dashboard" | "add-expense" | "expense-list"

export default function Home() {
  const [currentView, setCurrentView] = useState<View>("dashboard")
  const { isAuthenticated, currentUser, logout } = useAuthStore()

  if (!isAuthenticated) {
    return <LoginForm />
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <BarChart3 className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">SmartSpend</h1>
                <p className="text-sm text-muted-foreground">Expense Tracking System</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium">{currentUser?.name}</p>
                <p className="text-xs text-muted-foreground">{currentUser?.department}</p>
              </div>

              <nav className="flex gap-2">
                <Button
                  variant={currentView === "dashboard" ? "default" : "ghost"}
                  onClick={() => setCurrentView("dashboard")}
                >
                  <BarChart3 className="mr-2 h-4 w-4" />
                  Dashboard
                </Button>
                <Button
                  variant={currentView === "add-expense" ? "default" : "ghost"}
                  onClick={() => setCurrentView("add-expense")}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Expense
                </Button>
                <Button
                  variant={currentView === "expense-list" ? "default" : "ghost"}
                  onClick={() => setCurrentView("expense-list")}
                >
                  <List className="mr-2 h-4 w-4" />
                  View All
                </Button>
                <Button variant="outline" onClick={logout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </Button>
              </nav>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {currentView === "dashboard" && <DashboardView />}
        {currentView === "add-expense" && <ExpenseForm />}
        {currentView === "expense-list" && <ExpenseList />}
      </main>
    </div>
  )
}
