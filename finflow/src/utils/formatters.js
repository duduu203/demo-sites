export const INCOME_CATEGORIES = [
  'Subscription Revenue',
  'Consulting',
  'Investments',
  'Other Income',
]

export const EXPENSE_CATEGORIES = [
  'Payroll',
  'Infrastructure',
  'Software & SaaS',
  'Marketing',
  'Operations',
  'Travel',
  'Other Expense',
]

export const CATEGORY_META = {
  'Subscription Revenue': {
    color: '#059669',
    darkColor: '#34D399',
    dotClass: 'bg-emerald-600 dark:bg-emerald-400',
    fillClass: 'fill-emerald-600 dark:fill-emerald-400',
    badgeClass:
      'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-400 dark:ring-emerald-500/25',
    icon: 'repeat',
  },
  Consulting: {
    color: '#0D9488',
    darkColor: '#2DD4BF',
    dotClass: 'bg-teal-600 dark:bg-teal-400',
    fillClass: 'fill-teal-600 dark:fill-teal-400',
    badgeClass:
      'bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-200/80 dark:bg-teal-500/15 dark:text-teal-400 dark:ring-teal-500/25',
    icon: 'briefcase',
  },
  Investments: {
    color: '#0284C7',
    darkColor: '#38BDF8',
    dotClass: 'bg-sky-600 dark:bg-sky-400',
    fillClass: 'fill-sky-600 dark:fill-sky-400',
    badgeClass:
      'bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-200/80 dark:bg-sky-500/15 dark:text-sky-400 dark:ring-sky-500/25',
    icon: 'trending-up',
  },
  'Other Income': {
    color: '#10B981',
    darkColor: '#34D399',
    dotClass: 'bg-emerald-500 dark:bg-emerald-400',
    fillClass: 'fill-emerald-500 dark:fill-emerald-400',
    badgeClass:
      'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-400 dark:ring-emerald-500/25',
    icon: 'wallet',
  },
  Payroll: {
    color: '#0F172A',
    darkColor: '#E2E8F0',
    dotClass: 'bg-slate-900 dark:bg-slate-200',
    fillClass: 'fill-slate-900 dark:fill-slate-200',
    badgeClass:
      'bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-200/80 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700',
    icon: 'users',
  },
  Infrastructure: {
    color: '#0D9488',
    darkColor: '#2DD4BF',
    dotClass: 'bg-teal-600 dark:bg-teal-400',
    fillClass: 'fill-teal-600 dark:fill-teal-400',
    badgeClass:
      'bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-200/80 dark:bg-teal-500/15 dark:text-teal-400 dark:ring-teal-500/25',
    icon: 'server',
  },
  'Software & SaaS': {
    color: '#4F46E5',
    darkColor: '#818CF8',
    dotClass: 'bg-indigo-600 dark:bg-indigo-400',
    fillClass: 'fill-indigo-600 dark:fill-indigo-400',
    badgeClass:
      'bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-200/80 dark:bg-indigo-500/15 dark:text-indigo-400 dark:ring-indigo-500/25',
    icon: 'layers',
  },
  Marketing: {
    color: '#E11D48',
    darkColor: '#FB7185',
    dotClass: 'bg-rose-600 dark:bg-rose-400',
    fillClass: 'fill-rose-600 dark:fill-rose-400',
    badgeClass:
      'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200/80 dark:bg-rose-500/15 dark:text-rose-400 dark:ring-rose-500/25',
    icon: 'megaphone',
  },
  Operations: {
    color: '#D97706',
    darkColor: '#FBBF24',
    dotClass: 'bg-amber-600 dark:bg-amber-400',
    fillClass: 'fill-amber-600 dark:fill-amber-400',
    badgeClass:
      'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200/80 dark:bg-amber-500/15 dark:text-amber-400 dark:ring-amber-500/25',
    icon: 'building',
  },
  Travel: {
    color: '#0284C7',
    darkColor: '#38BDF8',
    dotClass: 'bg-sky-600 dark:bg-sky-400',
    fillClass: 'fill-sky-600 dark:fill-sky-400',
    badgeClass:
      'bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-200/80 dark:bg-sky-500/15 dark:text-sky-400 dark:ring-sky-500/25',
    icon: 'plane',
  },
  'Other Expense': {
    color: '#64748B',
    darkColor: '#94A3B8',
    dotClass: 'bg-slate-500 dark:bg-slate-400',
    fillClass: 'fill-slate-500 dark:fill-slate-400',
    badgeClass:
      'bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-200/80 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700',
    icon: 'receipt',
  },
}

const FALLBACK_META = {
  color: '#64748B',
  darkColor: '#94A3B8',
  dotClass: 'bg-slate-500 dark:bg-slate-400',
  fillClass: 'fill-slate-500 dark:fill-slate-400',
  badgeClass:
    'bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-200/80 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700',
  icon: 'receipt',
}

export function getCategoryMeta(category) {
  return CATEGORY_META[category] || FALLBACK_META
}

export function formatCurrency(amount, options = {}) {
  const { showSign = false, compact = false } = options
  const num = Number(amount) || 0
  const abs = Math.abs(num)

  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: compact ? 'compact' : 'standard',
    minimumFractionDigits: compact ? 1 : 2,
    maximumFractionDigits: compact ? 1 : 2,
  }).format(abs)

  if (num < 0) return `-${formatted}`
  if (showSign && num > 0) return `+${formatted}`
  return formatted
}

export function formatPercent(value) {
  const num = Number(value)
  if (!Number.isFinite(num)) return '0.0%'
  return `${num.toFixed(1)}%`
}

export function formatDate(dateString) {
  if (!dateString) return '—'
  const parts = String(dateString).split('-')
  if (parts.length === 3) {
    const year = Number(parts[0])
    const month = Number(parts[1]) - 1
    const day = Number(parts[2])
    const parsed = new Date(year, month, day)
    if (!Number.isNaN(parsed.getTime())) {
      return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }).format(parsed)
    }
  }
  const fallback = new Date(dateString)
  if (Number.isNaN(fallback.getTime())) return dateString
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(fallback)
}

export function formatMonthLabel(monthKey) {
  const [year, month] = monthKey.split('-')
  const date = new Date(Number(year), Number(month) - 1, 1)
  if (Number.isNaN(date.getTime())) return monthKey
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: '2-digit',
  }).format(date)
}

export function getTodayISO() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function calculateSummary(transactions) {
  let totalIncome = 0
  let totalExpenses = 0
  let incomeCount = 0
  let expenseCount = 0

  for (const tx of transactions) {
    const amount = Number(tx.amount) || 0
    if (tx.type === 'income') {
      totalIncome += amount
      incomeCount += 1
    } else {
      totalExpenses += amount
      expenseCount += 1
    }
  }

  const balance = totalIncome - totalExpenses
  const savingsRate = totalIncome > 0 ? (balance / totalIncome) * 100 : 0
  const netMargin = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0
  const avgIncome = incomeCount > 0 ? totalIncome / incomeCount : 0
  const avgExpense = expenseCount > 0 ? totalExpenses / expenseCount : 0

  return {
    totalIncome,
    totalExpenses,
    balance,
    savingsRate,
    netMargin,
    avgIncome,
    avgExpense,
    incomeCount,
    expenseCount,
  }
}

export function buildMonthlySeries(transactions) {
  const map = new Map()

  for (const tx of transactions) {
    if (!tx.date || tx.date.length < 7) continue
    const key = tx.date.slice(0, 7)
    if (!map.has(key)) {
      map.set(key, {
        monthKey: key,
        label: formatMonthLabel(key),
        income: 0,
        expenses: 0,
        net: 0,
      })
    }
    const entry = map.get(key)
    const amount = Number(tx.amount) || 0
    if (tx.type === 'income') {
      entry.income += amount
    } else {
      entry.expenses += amount
    }
    entry.net = entry.income - entry.expenses
  }

  return Array.from(map.values()).sort((a, b) => a.monthKey.localeCompare(b.monthKey))
}

export function buildCategoryBreakdown(transactions, type = 'expense') {
  const totals = new Map()
  let grandTotal = 0

  for (const tx of transactions) {
    if (tx.type !== type) continue
    const amount = Number(tx.amount) || 0
    const category = tx.category || (type === 'income' ? 'Other Income' : 'Other Expense')
    grandTotal += amount
    const existing = totals.get(category) || { category, total: 0, count: 0 }
    existing.total += amount
    existing.count += 1
    totals.set(category, existing)
  }

  return Array.from(totals.values())
    .sort((a, b) => b.total - a.total)
    .map((item) => {
      const meta = getCategoryMeta(item.category)
      return {
        ...item,
        percentage: grandTotal > 0 ? (item.total / grandTotal) * 100 : 0,
        color: meta.color,
        darkColor: meta.darkColor,
        dotClass: meta.dotClass,
        fillClass: meta.fillClass,
        badgeClass: meta.badgeClass,
      }
    })
}
