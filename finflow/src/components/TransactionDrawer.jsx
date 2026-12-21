import { useEffect, useState } from 'react'
import { ArrowDownLeft, ArrowUpRight, Loader2, X } from 'lucide-react'
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  getTodayISO,
} from '../utils/formatters'

export default function TransactionDrawer({
  initialTransaction = null,
  onClose,
  onSubmit,
  isSaving = false,
}) {
  const isEditing = Boolean(initialTransaction)
  const [type, setType] = useState(initialTransaction?.type || 'expense')
  const [title, setTitle] = useState(initialTransaction?.title || '')
  const [amount, setAmount] = useState(
    initialTransaction?.amount != null ? String(initialTransaction.amount) : ''
  )
  const [category, setCategory] = useState(
    initialTransaction?.category || EXPENSE_CATEGORIES[0]
  )
  const [date, setDate] = useState(initialTransaction?.date || getTodayISO())
  const [formError, setFormError] = useState('')

  const baseCategories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES
  const categories = baseCategories.includes(category)
    ? baseCategories
    : [category, ...baseCategories]

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isSaving) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isSaving, onClose])

  const handleTypeSwitch = (nextType) => {
    setType(nextType)
    const nextList = nextType === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES
    setCategory(nextList[0])
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setFormError('')

    const numericAmount = Number.parseFloat(amount)
    if (!title.trim()) {
      setFormError('Please enter a transaction title.')
      return
    }
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setFormError('Please enter an amount greater than 0.')
      return
    }
    if (!date) {
      setFormError('Please choose a transaction date.')
      return
    }

    const ok = await onSubmit({
      title: title.trim(),
      amount: numericAmount,
      type,
      category,
      date,
    })

    if (ok) {
      setTitle('')
      setAmount('')
      setType('expense')
      setCategory(EXPENSE_CATEGORIES[0])
      setDate(getTodayISO())
      onClose()
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/25 backdrop-blur-[2px] dark:bg-slate-950/70"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isSaving) onClose()
      }}
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-gray-200 bg-white shadow-xl transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5 dark:border-slate-800">
          <div>
            <h2
              id="drawer-title"
              className="font-display text-lg font-semibold text-[#0F172A] dark:text-slate-100"
            >
              {isEditing ? 'Edit Transaction' : 'New Transaction'}
            </h2>
            <p className="mt-0.5 text-xs text-[#64748B] dark:text-slate-400">
              {isEditing
                ? 'Update the details of this ledger entry.'
                : 'Record an incoming payout or outgoing expense.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            aria-label="Close drawer"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-gray-100 hover:text-[#0F172A] disabled:opacity-50 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-1 flex-col justify-between overflow-y-auto p-6">
          <div className="space-y-5">
            {/* Segmented Type Toggle */}
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                Transaction Type
              </label>
              <div className="grid grid-cols-2 gap-2 rounded-xl border border-gray-200 bg-[#F6F8FB] p-1 dark:border-slate-800 dark:bg-slate-950">
                <button
                  type="button"
                  onClick={() => handleTypeSwitch('expense')}
                  className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition-all ${
                    type === 'expense'
                      ? 'bg-white text-rose-600 shadow-xs ring-1 ring-rose-200/80 dark:bg-rose-500/15 dark:text-rose-400 dark:ring-rose-500/30'
                      : 'text-[#64748B] hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  <ArrowUpRight className="h-4 w-4" />
                  Expense
                </button>
                <button
                  type="button"
                  onClick={() => handleTypeSwitch('income')}
                  className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition-all ${
                    type === 'income'
                      ? 'bg-white text-emerald-600 shadow-xs ring-1 ring-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-400 dark:ring-emerald-500/30'
                      : 'text-[#64748B] hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  <ArrowDownLeft className="h-4 w-4" />
                  Income
                </button>
              </div>
            </div>

            {/* Title */}
            <div>
              <label
                htmlFor="tx-title"
                className="mb-1.5 block text-sm font-medium text-[#0F172A] dark:text-slate-200"
              >
                Description
              </label>
              <input
                id="tx-title"
                type="text"
                required
                placeholder={
                  type === 'income'
                    ? 'e.g., Stripe Payout — Enterprise Plan'
                    : 'e.g., AWS Cloud Infrastructure'
                }
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-slate-900/10 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-slate-500 dark:focus:ring-slate-100/10"
              />
            </div>

            {/* Amount */}
            <div>
              <label
                htmlFor="tx-amount"
                className="mb-1.5 block text-sm font-medium text-[#0F172A] dark:text-slate-200"
              >
                Amount (USD)
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-sm font-medium text-[#64748B] dark:text-slate-400">
                  $
                </span>
                <input
                  id="tx-amount"
                  type="number"
                  step="0.01"
                  min="0.01"
                  required
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-8 pr-3.5 text-sm font-medium tabular-nums text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-slate-900/10 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-slate-500 dark:focus:ring-slate-100/10"
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label
                htmlFor="tx-category"
                className="mb-1.5 block text-sm font-medium text-[#0F172A] dark:text-slate-200"
              >
                Category
              </label>
              <select
                id="tx-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-slate-900/10 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-slate-500 dark:focus:ring-slate-100/10"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Date */}
            <div>
              <label
                htmlFor="tx-date"
                className="mb-1.5 block text-sm font-medium text-[#0F172A] dark:text-slate-200"
              >
                Date
              </label>
              <input
                id="tx-date"
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm tabular-nums text-[#0F172A] focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-slate-900/10 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-slate-500 dark:focus:ring-slate-100/10"
              />
            </div>

            {formError && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300">
                {formError}
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="mt-8 flex items-center gap-3 border-t border-gray-100 pt-5 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              className="flex-1 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:bg-gray-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#1E293B] disabled:opacity-60 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white"
            >
              {isSaving && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>
                {isSaving ? 'Saving…' : isEditing ? 'Save Changes' : 'Save Transaction'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
