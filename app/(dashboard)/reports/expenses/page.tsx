'use client'
// @featuretrace:reports — page /reports/expenses
// Layer: frontend
// Data flow: page /reports/expenses → GET /api/reports/expenses → Expense.
// Related: app/api/reports/expenses/route.ts

/**
 * @featuretrace Expense Report
 * @route GET /reports/expenses
 * @permission view_expense_reports
 * @calls GET /api/reports/expenses?months=N
 * @layout DashboardLayout (sidebar + header visible)
 */

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Download, Printer } from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { formatDate, formatCurrency, currencySymbol } from '@/lib/utils'
import { Money } from '@/components/ui/money'

const CATEGORY_COLORS: Record<string, string> = {
  RENT: '#3B82F6',
  UTILITIES: '#10B981',
  SALARIES: '#F59E0B',
  MATERIALS: '#8B5CF6',
  MARKETING: '#EC4899',
  MAINTENANCE: '#06B6D4',
  TRANSPORT: '#EF4444',
  OFFICE_SUPPLIES: '#84CC16',
  PROFESSIONAL_FEES: '#F97316',
  INSURANCE: '#A855F7',
  BANK_CHARGES: '#6366F1',
  MISCELLANEOUS: '#6B7280',
}

// @functionlens:fn-09efe3d3cde2f433
export default function ExpenseReportPage() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [timeRange, setTimeRange] = useState(6)

  useEffect(() => {
    fetchReport()
  }, [timeRange])

  const fetchReport = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`/api/reports/expenses?months=${timeRange}`)
      const data = await response.json()

      if (!response.ok || data.error) {
        setError(data.error || 'Failed to load report')
        setData(null)
      } else {
        setData(data)
      }
    } catch (err) {
      setError('Failed to load report')
      setData(null)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="p-8">Loading...</div>
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <h2 className="text-xl font-bold text-red-900 mb-2">Access Denied</h2>
          <p className="text-red-700">{error}</p>
          <p className="text-sm text-red-600 mt-2">
            You need OWNER or ADMIN role to view expense reports.
          </p>
        </div>
      </div>
    )
  }

  if (!data) {
    return <div className="p-8">No data available</div>
  }

  return (
      <div className="bg-slate-50">
        <header className="bg-white border-b border-slate-200 print:hidden">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold">Expense Report</h1>
                <p className="text-sm text-slate-600">
                  Last {timeRange} months • Generated {formatDate(new Date())}
                </p>
              </div>
              <div className="flex gap-2">
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(parseInt(e.target.value))}
                  className="px-3 py-2 border border-slate-300 rounded-lg"
                >
                  <option value={3}>3 Months</option>
                  <option value={6}>6 Months</option>
                  <option value={12}>12 Months</option>
                </select>
                <Button variant="outline" onClick={() => window.print()}>
                  <Printer className="h-4 w-4 mr-2" />
                  Print
                </Button>
                <Button>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-6">
          {/* Summary Cards */}
          <div className="grid gap-4 md:grid-cols-4 mb-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Total Expenses</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">
                <Money amount={data.summary.totalExpenses} />
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">This Month</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">
                <Money amount={data.summary.thisMonth} />
              </p>
              <p className="text-xs text-slate-600">
                {data.summary.growth >= 0 ? '+' : ''}
                {data.summary.growth}% vs last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{data.summary.transactionCount}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Avg/Month</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">
                <Money amount={data.summary.totalExpenses / data.expensesByMonth.length} decimals={0} />
              </p>
            </CardContent>
          </Card>
        </div>

          {/* Charts */}
          <div className="grid gap-6 md:grid-cols-2 mb-6">
          {/* Monthly Trend */}
          <Card>
            <CardHeader>
              <CardTitle>Monthly Expense Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.expensesByMonth}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="amount" fill="#EF4444" name={`Expenses (${currencySymbol()})`} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Category Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle>Expenses by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={data.expensesByCategory}
                      dataKey="amount"
                      nameKey="category"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label
                    >
                      {data.expensesByCategory.map((entry: any, index: number) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={CATEGORY_COLORS[entry.category] || '#6B7280'}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

          {/* Category Table */}
          <Card className="mb-6">
          <CardHeader>
            <CardTitle>Category Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2">Category</th>
                  <th className="text-right p-2">Transactions</th>
                  <th className="text-right p-2">Total Amount</th>
                  <th className="text-right p-2">% of Total</th>
                </tr>
              </thead>
              <tbody>
                {data.expensesByCategory.map((cat: any) => (
                  <tr key={cat.category} className="border-b">
                    <td className="p-2">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded"
                          style={{ backgroundColor: CATEGORY_COLORS[cat.category] }}
                        />
                        {cat.category.replace(/_/g, ' ')}
                      </div>
                    </td>
                    <td className="text-right p-2">{cat.count}</td>
                    <td className="text-right p-2">
                      {formatCurrency(cat.amount)}
                    </td>
                    <td className="text-right p-2">
                      {((cat.amount / data.summary.totalExpenses) * 100).toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

          {/* Top Expenses */}
          <Card>
          <CardHeader>
            <CardTitle>Top 10 Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {data.topExpenses.map((expense: any) => (
                <div
                  key={expense.id}
                  className="flex justify-between items-center p-3 border border-slate-200 rounded-lg"
                >
                  <div>
                    <p className="font-semibold">{expense.title}</p>
                    <p className="text-sm text-slate-600">
                      {expense.category.replace(/_/g, ' ')} • {expense.user.name} •{' '}
                      {formatDate(expense.date)}
                    </p>
                  </div>
                  <p className="text-lg font-bold text-red-600">
                    {formatCurrency(expense.amount)}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
          </Card>
        </main>
      </div>
  )
}
