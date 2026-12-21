import { ArrowDownLeft, ArrowUpRight, Scale } from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  buildCategoryBreakdown,
  buildMonthlySeries,
  calculateSummary,
  formatCurrency,
  formatPercent,
} from '../utils/formatters'
import CategoryIcon from './CategoryIcon'

function MonthlyBarTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  const income = payload.find((p) => p.dataKey === 'income')?.value ?? 0
  const expenses = payload.find((p) => p.dataKey === 'expenses')?.value ?? 0
  const net = income - expenses

  return (
    <div className="rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 shadow-md dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/40">
      <p className="mb-1.5 text-xs font-semibold text-[#0F172A] dark:text-slate-100">
        {label}
      </p>
      <div className="space-y-1 text-xs">
        <div className="flex items-center justify-between gap-5">
          <span className="flex items-center gap-1.5 text-[#64748B] dark:text-slate-400">
            <span className="h-2 w-2 rounded-full bg-[#0D9488] dark:bg-teal-400" />
            Income
          </span>
          <span className="font-semibold tabular-nums text-[#0F172A] dark:text-slate-100">
            {formatCurrency(income)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-5">
          <span className="flex items-center gap-1.5 text-[#64748B] dark:text-slate-400">
            <span className="h-2 w-2 rounded-full bg-[#E11D48] dark:bg-rose-400" />
            Expenses
          </span>
          <span className="font-semibold tabular-nums text-[#0F172A] dark:text-slate-100">
            {formatCurrency(expenses)}
          </span>
        </div>
        <div className="mt-1.5 flex items-center justify-between gap-5 border-t border-gray-100 pt-1.5 dark:border-slate-800">
          <span className="text-[#64748B] dark:text-slate-400">Net Cash Flow</span>
          <span
            className={`font-semibold tabular-nums ${
              net >= 0
                ? 'text-[#059669] dark:text-emerald-400'
                : 'text-[#E11D48] dark:text-rose-400'
            }`}
          >
            {formatCurrency(net, { showSign: true })}
          </span>
        </div>
      </div>
    </div>
  )
}

export default function AnalyticsView({ transactions, isDark = false }) {
  const summary = calculateSummary(transactions)
  const monthlySeries = buildMonthlySeries(transactions)
  const topSpending = buildCategoryBreakdown(transactions, 'expense')

  const gridStroke = isDark ? '#1E293B' : '#E5E7EB'
  const tickFill = isDark ? '#94A3B8' : '#64748B'
  const cursorFill = isDark ? 'rgba(148, 163, 184, 0.08)' : 'rgba(15, 23, 42, 0.04)'
  const incomeBarFill = isDark ? '#2DD4BF' : '#0D9488'
  const expenseBarFill = isDark ? '#FB7185' : '#E11D48'

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] dark:text-slate-100">
          Financial Analytics
        </h1>
        <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
          Unit efficiency, monthly inflow-to-outflow velocity, and spending concentration.
        </p>
      </div>

      {/* Key Financial Ratios */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {/* Net Margin */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
              Net Margin
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488] dark:bg-teal-500/15 dark:text-teal-400">
              <Scale className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-5 font-display text-3xl font-bold tracking-tight tabular-nums text-[#0F172A] dark:text-slate-100">
            {formatPercent(summary.netMargin)}
          </p>
          <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
            Net cash retained per dollar of revenue
          </p>
        </div>

        {/* Average Income */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
              Average Income
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#059669] dark:bg-emerald-500/15 dark:text-emerald-400">
              <ArrowDownLeft className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-5 font-display text-3xl font-bold tracking-tight tabular-nums text-[#0F172A] dark:text-slate-100">
            {formatCurrency(summary.avgIncome)}
          </p>
          <p className="mt-1 text-xs tabular-nums text-[#64748B] dark:text-slate-400">
            Across {summary.incomeCount} incoming{' '}
            {summary.incomeCount === 1 ? 'transaction' : 'transactions'}
          </p>
        </div>

        {/* Average Expense */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
              Average Expense
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF1F2] text-[#E11D48] dark:bg-rose-500/15 dark:text-rose-400">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-5 font-display text-3xl font-bold tracking-tight tabular-nums text-[#0F172A] dark:text-slate-100">
            {formatCurrency(summary.avgExpense)}
          </p>
          <p className="mt-1 text-xs tabular-nums text-[#64748B] dark:text-slate-400">
            Across {summary.expenseCount} outgoing{' '}
            {summary.expenseCount === 1 ? 'transaction' : 'transactions'}
          </p>
        </div>
      </div>

      {/* Main Analytics Bento Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Monthly Income vs. Expense Bar Chart */}
        <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-semibold text-[#0F172A] dark:text-slate-100">
                Monthly Income vs. Expenses
              </h2>
              <p className="mt-0.5 text-xs text-[#64748B] dark:text-slate-400">
                Side-by-side comparison of monthly inflows and burn
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs font-medium text-[#64748B] dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#0D9488] dark:bg-teal-400" />
                Income
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#E11D48] dark:bg-rose-400" />
                Expenses
              </span>
            </div>
          </div>

          {monthlySeries.length === 0 ? (
            <div className="flex h-80 items-center justify-center rounded-xl border border-dashed border-gray-200 bg-[#F6F8FB] text-sm text-[#64748B] dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
              Not enough data to render monthly bars.
            </div>
          ) : (
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={monthlySeries}
                  margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
                  barGap={6}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                  <XAxis
                    dataKey="label"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: tickFill, fontSize: 12 }}
                    dy={8}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: tickFill, fontSize: 12 }}
                    tickFormatter={(v) => formatCurrency(v, { compact: true })}
                    width={62}
                  />
                  <Tooltip
                    content={<MonthlyBarTooltip />}
                    isAnimationActive={false}
                    wrapperStyle={{ pointerEvents: 'none', transition: 'none' }}
                    cursor={{ fill: cursorFill }}
                  />
                  <Bar
                    dataKey="income"
                    fill={incomeBarFill}
                    radius={[6, 6, 0, 0]}
                    maxBarSize={28}
                    animationDuration={350}
                  />
                  <Bar
                    dataKey="expenses"
                    fill={expenseBarFill}
                    radius={[6, 6, 0, 0]}
                    maxBarSize={28}
                    animationDuration={350}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </section>

        {/* Top Spending Categories Progress Bars */}
        <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
          <div className="mb-5">
            <h2 className="font-display text-base font-semibold text-[#0F172A] dark:text-slate-100">
              Top Spending Categories
            </h2>
            <p className="mt-0.5 text-xs text-[#64748B] dark:text-slate-400">
              Ranked share of total operating expenses
            </p>
          </div>

          {topSpending.length === 0 ? (
            <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-gray-200 bg-[#F6F8FB] text-sm text-[#64748B] dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
              No expenses recorded yet.
            </div>
          ) : (
            <ul className="space-y-4">
              {topSpending.map((item) => {
                const barWidth = Math.max(Math.min(item.percentage, 100), 2)
                return (
                  <li key={item.category} className="space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-gray-200/80 bg-[#F6F8FB] text-[#0F172A] dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-200">
                          <CategoryIcon category={item.category} className="h-3.5 w-3.5" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-[#0F172A] dark:text-slate-100">
                            {item.category}
                          </p>
                          <p className="text-[11px] tabular-nums text-[#64748B] dark:text-slate-400">
                            {item.count} {item.count === 1 ? 'entry' : 'entries'}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 text-right tabular-nums">
                        <p className="text-sm font-semibold text-[#0F172A] dark:text-slate-100">
                          {formatCurrency(item.total)}
                        </p>
                        <p className="text-[11px] font-medium text-[#64748B] dark:text-slate-400">
                          {formatPercent(item.percentage)}
                        </p>
                      </div>
                    </div>

                    <svg
                      className="block h-2 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-slate-800"
                      role="progressbar"
                      aria-valuenow={Math.round(item.percentage)}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${item.category} share of expenses`}
                    >
                      <rect
                        width={`${barWidth}%`}
                        height="100%"
                        rx="4"
                        className={item.fillClass}
                      />
                    </svg>
                  </li>
                )
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}
