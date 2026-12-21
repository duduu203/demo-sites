import { useMemo, useState } from 'react'
import { Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { formatCurrency, formatDate, getCategoryMeta } from '../utils/formatters'
import CategoryIcon from './CategoryIcon'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'income', label: 'Income' },
  { id: 'expense', label: 'Expense' },
]

export default function TransactionsView({
  transactions,
  onOpenNewModal,
  onEditTransaction,
  onDeleteTransaction,
}) {
  const [searchQuery, setSearchQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')

  const filteredTransactions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return transactions.filter((tx) => {
      if (typeFilter !== 'all' && tx.type !== typeFilter) return false
      if (!query) return true
      return (
        tx.title.toLowerCase().includes(query) ||
        tx.category.toLowerCase().includes(query) ||
        String(tx.date).toLowerCase().includes(query)
      )
    })
  }, [transactions, searchQuery, typeFilter])

  const filteredNet = useMemo(() => {
    return filteredTransactions.reduce((acc, tx) => {
      return acc + (tx.type === 'income' ? Number(tx.amount) : -Number(tx.amount))
    }, 0)
  }, [filteredTransactions])

  return (
    <div className="space-y-5">
      {/* View Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] dark:text-slate-100">
            Transactions
          </h1>
          <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
            Search, filter, and manage every ledger entry.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenNewModal}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#1E293B] dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white"
        >
          <Plus className="h-4 w-4" strokeWidth={2.25} />
          <span>New Transaction</span>
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-xs transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B] dark:text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title, category, or date…"
            className="w-full rounded-xl border border-gray-200 bg-[#F6F8FB] py-2 pl-10 pr-4 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F172A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-slate-600 dark:focus:bg-slate-950 dark:focus:ring-slate-100/10"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
          <div className="inline-flex items-center gap-1 rounded-full border border-gray-200 bg-[#F6F8FB] p-1 dark:border-slate-800 dark:bg-slate-950">
            {FILTERS.map((filter) => {
              const active = typeFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setTypeFilter(filter.id)}
                  className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#0F172A] text-white shadow-xs dark:bg-slate-100 dark:text-slate-950'
                      : 'text-[#64748B] hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>

          <span className="text-xs font-medium tabular-nums text-[#64748B] dark:text-slate-400">
            {filteredTransactions.length} shown · Net{' '}
            <span
              className={
                filteredNet >= 0
                  ? 'font-semibold text-[#059669] dark:text-emerald-400'
                  : 'font-semibold text-[#E11D48] dark:text-rose-400'
              }
            >
              {formatCurrency(filteredNet, { showSign: true })}
            </span>
          </span>
        </div>
      </div>

      {/* Data Card / Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900">
        {filteredTransactions.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <p className="text-sm font-medium text-[#0F172A] dark:text-slate-100">
              No matching transactions
            </p>
            <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
              Try clearing your search filter or record a new transaction.
            </p>
          </div>
        ) : (
          <>
            {/* Mobile Stacked Card List (< md) */}
            <ul className="divide-y divide-gray-100 dark:divide-slate-800 md:hidden">
              {filteredTransactions.map((tx) => {
                const isIncome = tx.type === 'income'
                const meta = getCategoryMeta(tx.category)

                return (
                  <li
                    key={tx.id}
                    className="space-y-3 p-4 transition-colors hover:bg-[#F6F8FB]/70 dark:hover:bg-slate-800/40"
                  >
                    {/* Top Row: Icon + Title left, Amount right */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gray-200/80 bg-[#F6F8FB] text-[#0F172A] dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-200">
                          <CategoryIcon category={tx.category} className="h-4 w-4" />
                        </span>
                        <p className="truncate text-sm font-medium text-[#0F172A] dark:text-slate-100">
                          {tx.title}
                        </p>
                      </div>

                      <span
                        className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold tabular-nums ${
                          isIncome
                            ? 'bg-[#ECFDF5] text-[#059669] dark:bg-emerald-500/15 dark:text-emerald-400'
                            : 'bg-[#FFF1F2] text-[#E11D48] dark:bg-rose-500/15 dark:text-rose-400'
                        }`}
                      >
                        {isIncome ? '+' : '-'}
                        {formatCurrency(tx.amount)}
                      </span>
                    </div>

                    {/* Bottom Row: Category pill + Date left, Delete button right */}
                    <div className="flex items-center justify-between gap-2 pl-11">
                      <div className="flex min-w-0 flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-medium ${meta.badgeClass}`}
                        >
                          {tx.category}
                        </span>
                        <span className="whitespace-nowrap text-xs font-medium tabular-nums text-[#64748B] dark:text-slate-400">
                          {formatDate(tx.date)}
                        </span>
                      </div>

                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onEditTransaction(tx)}
                          aria-label={`Edit ${tx.title}`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-gray-100 hover:text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-slate-900/15 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteTransaction(tx.id)}
                          aria-label={`Delete ${tx.title}`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:text-slate-500 dark:hover:bg-rose-500/15 dark:hover:text-rose-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>

            {/* Tablet / Desktop Table (>= md) */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-gray-200 bg-[#F6F8FB]/70 text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                    <th className="py-3.5 pl-6 pr-4">Transaction</th>
                    <th className="px-4 py-3.5">Category</th>
                    <th className="px-4 py-3.5">Date</th>
                    <th className="px-4 py-3.5 text-right">Amount</th>
                    <th className="py-3.5 pl-4 pr-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm dark:divide-slate-800">
                  {filteredTransactions.map((tx) => {
                    const isIncome = tx.type === 'income'
                    const meta = getCategoryMeta(tx.category)

                    return (
                      <tr
                        key={tx.id}
                        className="group transition-colors hover:bg-[#F6F8FB]/70 dark:hover:bg-slate-800/40"
                      >
                        <td className="py-4 pl-6 pr-4">
                          <div className="flex items-center gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gray-200/80 bg-[#F6F8FB] text-[#0F172A] dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-200">
                              <CategoryIcon category={tx.category} className="h-4 w-4" />
                            </span>
                            <span className="font-medium text-[#0F172A] dark:text-slate-100">
                              {tx.title}
                            </span>
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${meta.badgeClass}`}
                          >
                            {tx.category}
                          </span>
                        </td>

                        <td className="px-4 py-4 text-xs font-medium tabular-nums text-[#64748B] dark:text-slate-400">
                          {formatDate(tx.date)}
                        </td>

                        <td className="px-4 py-4 text-right">
                          <span
                            className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold tabular-nums ${
                              isIncome
                                ? 'bg-[#ECFDF5] text-[#059669] dark:bg-emerald-500/15 dark:text-emerald-400'
                                : 'bg-[#FFF1F2] text-[#E11D48] dark:bg-rose-500/15 dark:text-rose-400'
                            }`}
                          >
                            {isIncome ? '+' : '-'}
                            {formatCurrency(tx.amount)}
                          </span>
                        </td>

                        <td className="py-4 pl-4 pr-6 text-right">
                          <div className="inline-flex items-center justify-end gap-1">
                            <button
                              type="button"
                              onClick={() => onEditTransaction(tx)}
                              aria-label={`Edit ${tx.title}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-gray-100 hover:text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-slate-900/15 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteTransaction(tx.id)}
                              aria-label={`Delete ${tx.title}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:text-slate-500 dark:hover:bg-rose-500/15 dark:hover:text-rose-400"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
