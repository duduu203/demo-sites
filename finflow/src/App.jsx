import { useCallback, useEffect, useState } from 'react'
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react'
import AnalyticsView from './components/AnalyticsView'
import OverviewView from './components/OverviewView'
import TopNav from './components/TopNav'
import TransactionDrawer from './components/TransactionDrawer'
import TransactionsView from './components/TransactionsView'
import { useTheme } from './hooks/useTheme'
import {
  fetchTransactions,
  insertTransaction,
  isSupabaseConfigured,
  removeTransaction,
} from './lib/supabase'

function sortTransactions(list) {
  return [...list].sort((a, b) => {
    const dateDiff = String(b.date || '').localeCompare(String(a.date || ''))
    if (dateDiff !== 0) return dateDiff
    return String(b.created_at || '').localeCompare(String(a.created_at || ''))
  })
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="h-52 animate-pulse rounded-2xl border border-gray-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-5" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:col-span-7">
          <div className="h-52 animate-pulse rounded-2xl border border-gray-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900" />
          <div className="h-52 animate-pulse rounded-2xl border border-gray-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900" />
          <div className="h-52 animate-pulse rounded-2xl border border-gray-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900" />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="h-80 animate-pulse rounded-2xl border border-gray-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-8" />
        <div className="h-80 animate-pulse rounded-2xl border border-gray-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-4" />
      </div>
    </div>
  )
}

export default function App() {
  const { isDark, toggleTheme } = useTheme()
  const [activeView, setActiveView] = useState('overview')
  const [transactions, setTransactions] = useState([])
  const [dataMode, setDataMode] = useState(isSupabaseConfigured ? 'live' : 'demo')
  const [fallbackReason, setFallbackReason] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [toast, setToast] = useState(null)

  const showToast = useCallback((type, message) => {
    setToast({ type, message })
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3500)
    return () => clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    let cancelled = false

    async function load() {
      setIsLoading(true)
      const result = await fetchTransactions()
      if (cancelled) return

      setTransactions(sortTransactions(result.data))
      setDataMode(result.mode)
      setFallbackReason(result.error || '')
      setIsLoading(false)
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  const handleAddTransaction = async (payload) => {
    setIsSaving(true)
    const { data, error } = await insertTransaction(payload, dataMode === 'live')
    setIsSaving(false)

    if (error || !data) {
      showToast('error', error || 'Could not save transaction.')
      return false
    }

    setTransactions((prev) => sortTransactions([data, ...prev]))
    showToast(
      'success',
      dataMode === 'live'
        ? 'Transaction saved to Supabase.'
        : 'Transaction added (Demo Mode).'
    )
    return true
  }

  const handleDeleteTransaction = async (id) => {
    setDeletingId(id)
    const { error } = await removeTransaction(id, dataMode === 'live')
    setDeletingId(null)

    if (error) {
      showToast('error', error)
      return
    }

    setTransactions((prev) => prev.filter((tx) => tx.id !== id))
    showToast('success', 'Transaction removed.')
  }

  return (
    <div className="min-h-screen bg-[#F6F8FB] text-[#0F172A] transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <TopNav
        activeView={activeView}
        onSelectView={setActiveView}
        onOpenNewModal={() => setIsDrawerOpen(true)}
        dataMode={dataMode}
        isLoading={isLoading}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      {/* Subtle Demo Mode Banner */}
      {!isLoading && dataMode === 'demo' && (
        <div className="border-b border-amber-200/80 bg-amber-50/70 transition-colors duration-200 dark:border-amber-500/20 dark:bg-amber-500/10">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 text-xs text-amber-800 dark:text-amber-300 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2">
              <Info className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>
                <strong className="font-semibold">Demo Mode (Local)</strong> —{' '}
                {fallbackReason
                  ? `Showing sample data because Supabase returned an error (${fallbackReason}).`
                  : 'Supabase environment variables are not configured. Changes stay in local session memory.'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 pt-7 pb-28 sm:px-6 md:pb-12 lg:px-8">
        {isLoading ? (
          <DashboardSkeleton />
        ) : (
          <>
            {activeView === 'overview' && (
              <OverviewView
                transactions={transactions}
                onViewAllTransactions={() => setActiveView('transactions')}
                isDark={isDark}
              />
            )}

            {activeView === 'transactions' && (
              <TransactionsView
                transactions={transactions}
                onOpenNewModal={() => setIsDrawerOpen(true)}
                onDeleteTransaction={handleDeleteTransaction}
                deletingId={deletingId}
              />
            )}

            {activeView === 'analytics' && (
              <AnalyticsView transactions={transactions} isDark={isDark} />
            )}
          </>
        )}
      </main>

      {/* Slide-over New Transaction Drawer */}
      {isDrawerOpen && (
        <TransactionDrawer
          onClose={() => setIsDrawerOpen(false)}
          onSubmit={handleAddTransaction}
          isSaving={isSaving}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed right-4 bottom-20 z-50 sm:right-6 md:bottom-6">
          <div
            role="status"
            className={`flex items-center gap-2.5 rounded-xl border bg-white px-4 py-3 text-sm font-medium shadow-lg dark:bg-slate-900 dark:shadow-black/40 ${
              toast.type === 'error'
                ? 'border-rose-200 text-rose-700 dark:border-rose-500/30 dark:text-rose-300'
                : 'border-gray-200 text-[#0F172A] dark:border-slate-700 dark:text-slate-100'
            }`}
          >
            {toast.type === 'error' ? (
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            )}
            <span>{toast.message}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="ml-1 rounded-md p-0.5 text-slate-400 hover:bg-gray-100 hover:text-[#0F172A] dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
