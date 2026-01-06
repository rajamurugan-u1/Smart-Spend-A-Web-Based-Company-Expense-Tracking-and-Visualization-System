"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useExpenseStore } from "@/lib/expense-store"
import { Check } from "lucide-react"

export function ExpenseForm() {
  const addExpense = useExpenseStore((state) => state.addExpense)
  const [showSuccess, setShowSuccess] = useState(false)

  const [formData, setFormData] = useState({
    employee: "",
    department: "",
    category: "",
    amount: "",
    date: new Date().toISOString().split("T")[0],
    description: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    addExpense({
      id: Date.now().toString(),
      employee: formData.employee,
      department: formData.department,
      category: formData.category,
      amount: Number.parseFloat(formData.amount),
      date: formData.date,
      description: formData.description,
    })

    // Reset form
    setFormData({
      employee: "",
      department: "",
      category: "",
      amount: "",
      date: new Date().toISOString().split("T")[0],
      description: "",
    })

    // Show success message
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Add New Expense</CardTitle>
          <CardDescription>Record a new expense transaction for your organization</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="employee">Employee Name</Label>
                <Input
                  id="employee"
                  placeholder="John Doe"
                  value={formData.employee}
                  onChange={(e) => setFormData({ ...formData, employee: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Input
                  id="department"
                  placeholder="Marketing, Sales, IT, etc."
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Input
                  id="category"
                  placeholder="Travel, Supplies, Equipment, etc."
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="amount">Amount (₹)</Label>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                placeholder="Brief description of the expense"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            <Button type="submit" className="w-full">
              Add Expense
            </Button>
          </form>

          {showSuccess && (
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-green-500/10 p-4 text-green-600">
              <Check className="h-5 w-5" />
              <span className="font-medium">Expense added successfully!</span>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
