"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useExpenseStore } from "@/lib/expense-store"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"

export function ExpenseList() {
  const { expenses, removeExpense } = useExpenseStore()

  const sortedExpenses = [...expenses].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Expenses</CardTitle>
        <CardDescription>Complete list of recorded expense transactions</CardDescription>
      </CardHeader>
      <CardContent>
        {expenses.length === 0 ? (
          <div className="py-12 text-center text-muted-foreground">
            No expenses recorded yet. Add your first expense to get started.
          </div>
        ) : (
          <div className="space-y-4">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="pb-3 text-left font-medium">Date</th>
                    <th className="pb-3 text-left font-medium">Employee</th>
                    <th className="pb-3 text-left font-medium">Department</th>
                    <th className="pb-3 text-left font-medium">Category</th>
                    <th className="pb-3 text-right font-medium">Amount</th>
                    <th className="pb-3 text-left font-medium">Description</th>
                    <th className="pb-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {sortedExpenses.map((expense) => (
                    <tr key={expense.id} className="border-b">
                      <td className="py-3 text-sm">{new Date(expense.date).toLocaleDateString()}</td>
                      <td className="py-3 text-sm">{expense.employee}</td>
                      <td className="py-3 text-sm">
                        <span className="rounded-full bg-primary/10 px-2 py-1 text-xs font-medium">
                          {expense.department}
                        </span>
                      </td>
                      <td className="py-3 text-sm">{expense.category}</td>
                      <td className="py-3 text-right text-sm font-semibold">₹{expense.amount.toLocaleString()}</td>
                      <td className="py-3 text-sm text-muted-foreground">{expense.description}</td>
                      <td className="py-3">
                        <Button variant="ghost" size="sm" onClick={() => removeExpense(expense.id)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between border-t pt-4">
              <span className="text-sm text-muted-foreground">
                Total: {expenses.length} expense{expenses.length !== 1 ? "s" : ""}
              </span>
              <span className="text-lg font-bold">
                Grand Total: ₹{expenses.reduce((sum, exp) => sum + exp.amount, 0).toLocaleString()}
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
