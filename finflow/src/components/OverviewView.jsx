import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  Percent,
  TrendingDown,
  TrendingUp,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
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
  formatDate,
  formatPercent,
  getCategoryMeta,
} from '../utils/formatters'
import CategoryIcon from './CategoryIcon'

function CashFlowTooltip({ active, payload, label }) {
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
            <span className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
            Income
          </span>
          <span className="font-semibold tabular-nums text-[#0F172A] dark:text-slate-100">
            {formatCurrency(income)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-5">
          <span className="flex items-center gap-1.5 text-[#64748B] dark:text-slate-400">
            <span className="h-2 w-2 rounded-full bg-rose-600 dark:bg-rose-400" />
            Expenses
          </span>
          <span className="font-semibold tabular-nums text-[#0F172A] dark:text-slate-100">
            {formatCurrency(expenses)}
          </span>
        </div>
        <div className="mt-1.5 flex items-center justify-between gap-5 border-t border-gray-100 pt-1.5 dark:border-slate-800">
          <span className="text-[#64748B] dark:text-slate-400">Net</span>
          <span
            className={`font-semibold tabular-nums ${
              net >= 0
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-rose-600 dark:text-rose-400'
            }`}
          >
            {formatCurrency(net, { showSign: true })}
          </span>
        </div>
      </div>
    </div>
  )
}

function CategoryTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const item = payload[0]?.payload
  if (!item) return null

  return (
    <div className="rounded-xl border border-gray-200 bg-white px-3 py-2 shadow-md dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/40">
      <p className="text-xs font-semibold text-[#0F172A] dark:text-slate-100">
        {item.category}
      </p>
      <p className="mt-0.5 text-xs font-medium tabular-nums text-[#64748B] dark:text-slate-400">
        {formatCurrency(item.total)} ({formatPercent(item.percentage)})
      </p>
    </div>
  )
}

export default function OverviewView({
  transactions,
  onViewAllTransactions,
  isDark = false,
}) {
  const summary = calculateSummary(transactions)
  const monthlySeries = buildMonthlySeries(transactions)
  const expenseCategories = buildCategoryBreakdown(transactions, 'expense')
  const recentTransactions = transactions.slice(0, 5)

  const gridStroke = isDark ? '#1E293B' : '#E5E7EB'
  const tickFill = isDark ? '#94A3B8' : '#64748B'
  const incomeStroke = isDark ? '#34D399' : '#059669'
  const expenseStroke = isDark ? '#FB7185' : '#E11D48'
  const activeDotRing = isDark ? '#0F172A' : '#FFFFFF'

  return (
    <div className="space-y-6">
      {/* Top Bento Row: Hero Balance + Compact KPI Strip */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Hero Balance Card */}
        <section className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-xs transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                Total Net Balance
              </span>
              <span className="rounded-full bg-[#F6F8FB] px-2.5 py-1 text-xs font-medium tabular-nums text-[#64748B] ring-1 ring-inset ring-gray-200/80 dark:bg-slate-800/80 dark:text-slate-300 dark:ring-slate-700">
                {transactions.length} entries
              </span>
            </div>

            <div className="mt-3 font-display text-4xl font-bold tracking-tight tabular-nums text-[#0F172A] dark:text-slate-100 sm:text-[2.6rem]">
              {formatCurrency(summary.balance)}
            </div>
            <p className="mt-1.5 text-sm text-[#64748B] dark:text-slate-400">
              Consolidated operating cash position across all recorded periods.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-gray-100 pt-5 dark:border-slate-800">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1.5 text-xs font-semibold tabular-nums text-[#059669] dark:bg-emerald-500/15 dark:text-emerald-400">
              <ArrowDownLeft className="h-3.5 w-3.5" />
              Inflow {formatCurrency(summary.totalIncome)}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF1F2] px-3 py-1.5 text-xs font-semibold tabular-nums text-[#E11D48] dark:bg-rose-500/15 dark:text-rose-400">
              <ArrowUpRight className="h-3.5 w-3.5" />
              Outflow {formatCurrency(summary.totalExpenses)}
            </span>
          </div>
        </section>

        {/* Compact KPI Strip */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:col-span-7">
          {/* Total Income */}
          <div className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-5 shadow-xs transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                Total Income
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#059669] dark:bg-emerald-500/15 dark:text-emerald-400">
                <TrendingUp className="h-4 w-4" />
              </span>
            </div>
            <div className="mt-6">
              <p className="font-display text-2xl font-bold tracking-tight tabular-nums text-[#0F172A] dark:text-slate-100">
                {formatCurrency(summary.totalIncome)}
              </p>
              <p className="mt-1 text-xs tabular-nums text-[#64748B] dark:text-slate-400">
                {summary.incomeCount} {summary.incomeCount === 1 ? 'deposit' : 'deposits'}
              </p>
            </div>
          </div>

          {/* Total Expenses */}
          <div className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-5 shadow-xs transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                Total Expenses
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF1F2] text-[#E11D48] dark:bg-rose-500/15 dark:text-rose-400">
                <TrendingDown className="h-4 w-4" />
              </span>
            </div>
            <div className="mt-6">
              <p className="font-display text-2xl font-bold tracking-tight tabular-nums text-[#0F172A] dark:text-slate-100">
                {formatCurrency(summary.totalExpenses)}
              </p>
              <p className="mt-1 text-xs tabular-nums text-[#64748B] dark:text-slate-400">
                {summary.expenseCount} {summary.expenseCount === 1 ? 'payout' : 'payouts'}
              </p>
            </div>
          </div>

          {/* Savings Rate */}
          <div className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-5 shadow-xs transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                Savings Rate
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488] dark:bg-teal-500/15 dark:text-teal-400">
                <Percent className="h-4 w-4" />
              </span>
            </div>
            <div className="mt-6">
              <p className="font-display text-2xl font-bold tracking-tight tabular-nums text-[#0F172A] dark:text-slate-100">
                {formatPercent(summary.savingsRate)}
              </p>
              <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                {summary.savingsRate >= 20 ? 'Healthy reserve margin' : 'Monitor operating burn'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Bento Row: Cash Flow Area Chart + Category Breakdown Donut */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Cash Flow Area Chart */}
        <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900 lg:col-span-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-semibold text-[#0F172A] dark:text-slate-100">
                Cash Flow Overview
              </h2>
              <p className="mt-0.5 text-xs text-[#64748B] dark:text-slate-400">
                Monthly income vs. operating expenses over time
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs font-medium text-[#64748B] dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#059669] dark:bg-emerald-400" />
                Income
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E11D48] dark:bg-rose-400" />
                Expenses
              </span>
            </div>
          </div>

          {monthlySeries.length === 0 ? (
            <div className="flex h-72 items-center justify-center rounded-xl border border-dashed border-gray-200 bg-[#F6F8FB] text-sm text-[#64748B] dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
              Add transactions to visualize monthly cash flow.
            </div>
          ) : (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={monthlySeries}
                  margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={incomeStroke} stopOpacity={isDark ? 0.28 : 0.22} />
                      <stop offset="100%" stopColor={incomeStroke} stopOpacity={0.01} />
                    </linearGradient>
                    <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={expenseStroke} stopOpacity={isDark ? 0.24 : 0.16} />
                      <stop offset="100%" stopColor={expenseStroke} stopOpacity={0.01} />
                    </linearGradient>
                  </defs>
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
                    content={<CashFlowTooltip />}
                    isAnimationActive={false}
                    wrapperStyle={{ pointerEvents: 'none', transition: 'none' }}
                    cursor={{
                      stroke: isDark ? '#334155' : '#CBD5E1',
                      strokeWidth: 1,
                      strokeDasharray: '3 3',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="income"
                    stroke={incomeStroke}
                    strokeWidth={2.25}
                    fill="url(#incomeGradient)"
                    animationDuration={350}
                    activeDot={{ r: 5, fill: incomeStroke, stroke: activeDotRing, strokeWidth: 2 }}
                  />
                  <Area
                    type="monotone"
                    dataKey="expenses"
                    stroke={expenseStroke}
                    strokeWidth={2.25}
                    fill="url(#expenseGradient)"
                    animationDuration={350}
                    activeDot={{ r: 5, fill: expenseStroke, stroke: activeDotRing, strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </section>

        {/* Category Breakdown Donut */}
        <section className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-xs transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
          <div>
            <h2 className="font-display text-base font-semibold text-[#0F172A] dark:text-slate-100">
              Spending Breakdown
            </h2>
            <p className="mt-0.5 text-xs text-[#64748B] dark:text-slate-400">
              Expense distribution by category
            </p>
          </div>

          {expenseCategories.length === 0 ? (
            <div className="my-6 flex h-56 items-center justify-center rounded-xl border border-dashed border-gray-200 bg-[#F6F8FB] text-sm text-[#64748B] dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
              No expenses recorded yet.
            </div>
          ) : (
            <>
              <div className="relative my-3 h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={expenseCategories}
                      dataKey="total"
                      nameKey="category"
                      cx="50%"
                      cy="50%"
                      innerRadius={56}
                      outerRadius={80}
                      paddingAngle={3}
                      stroke="none"
                      animationDuration={350}
                    >
                      {expenseCategories.map((entry) => (
                        <Cell
                          key={entry.category}
                          fill={isDark ? entry.darkColor : entry.color}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      content={<CategoryTooltip />}
                      isAnimationActive={false}
                      wrapperStyle={{ pointerEvents: 'none', transition: 'none' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                    Total
                  </span>
                  <span className="mt-0.5 text-sm font-bold tabular-nums text-[#0F172A] dark:text-slate-100">
                    {formatCurrency(summary.totalExpenses, { compact: true })}
                  </span>
                </div>
              </div>

              {/* Clean Inline Legend */}
              <ul className="space-y-2 border-t border-gray-100 pt-4 dark:border-slate-800">
                {expenseCategories.slice(0, 5).map((item) => (
                  <li
                    key={item.category}
                    className="flex items-center justify-between gap-2 text-xs"
                  >
                    <span className="flex min-w-0 items-center gap-2 text-[#0F172A] dark:text-slate-200">
                      <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${item.dotClass}`} />
                      <span className="truncate font-medium">{item.category}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-2.5 tabular-nums">
                      <span className="text-[#64748B] dark:text-slate-400">
                        {formatPercent(item.percentage)}
                      </span>
                      <span className="font-semibold text-[#0F172A] dark:text-slate-100">
                        {formatCurrency(item.total)}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      </div>

      {/* Bottom Bento Row: Recent Activity */}
      <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-semibold text-[#0F172A] dark:text-slate-100">
              Recent Activity
            </h2>
            <p className="mt-0.5 text-xs text-[#64748B] dark:text-slate-400">
              Latest 5 transactions posted to your ledger
            </p>
          </div>
          <button
            type="button"
            onClick={onViewAllTransactions}
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#F6F8FB] dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <span>View all</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {recentTransactions.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-200 bg-[#F6F8FB] py-10 text-center text-sm text-[#64748B] dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
            No recent transactions yet. Click &ldquo;+ New Transaction&rdquo; to add one.
          </div>
        ) : (
          <ul className="divide-y divide-gray-100 dark:divide-slate-800">
            {recentTransactions.map((tx) => {
              const isIncome = tx.type === 'income'
              const meta = getCategoryMeta(tx.category)
              return (
                <li
                  key={tx.id}
                  className="flex items-center justify-between gap-4 py-3.5 first:pt-1 last:pb-1"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-200/80 bg-[#F6F8FB] text-[#0F172A] dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-200">
                      <CategoryIcon category={tx.category} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#0F172A] dark:text-slate-100">
                        {tx.title}
                      </p>
                      <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-slate-400">
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${meta.badgeClass}`}
                        >
                          {tx.category}
                        </span>
                        <span className="tabular-nums">{formatDate(tx.date)}</span>
                      </div>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold tabular-nums sm:text-sm ${
                      isIncome
                        ? 'bg-[#ECFDF5] text-[#059669] dark:bg-emerald-500/15 dark:text-emerald-400'
                        : 'bg-[#FFF1F2] text-[#E11D48] dark:bg-rose-500/15 dark:text-rose-400'
                    }`}
                  >
                    {isIncome ? '+' : '-'}
                    {formatCurrency(tx.amount)}
                  </span>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </div>
  )
}
