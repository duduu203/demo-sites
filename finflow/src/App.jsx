import { useCallback, useEffect, useState } from 'react'
import { AlertCircle, CheckCircle2, X } from 'lucide-react'
import AnalyticsView from './components/AnalyticsView'
import OverviewView from './components/OverviewView'
import TopNav from './components/TopNav'
import TransactionDrawer from './components/TransactionDrawer'
import TransactionsView from './components/TransactionsView'
import { useTheme } from './hooks/useTheme'
import {
  createLocalTransaction,
  loadTransactionsFromStorage,
  resetTransactionsInStorage,
  saveTransactionsToStorage,
} from './lib/demoStorage'

function sortTransactions(list) {
  return [...list].sort((a, b) => {
    const dateDiff = String(b.date || '').localeCompare(String(a.date || ''))
    if (dateDiff !== 0) return dateDiff
    return String(b.created_at || '').localeCompare(String(a.created_at || ''))
  })
}

export default function App() {
  const { isDark, toggleTheme } = useTheme()
  const [activeView, setActiveView] = useState('overview')
  const [transactions, setTransactions] = useState(() =>
    sortTransactions(loadTransactionsFromStorage())
  )
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState(null)
  const [toast, setToast] = useState(null)

  const showToast = useCallback((type, message) => {
    setToast({ type, message })
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3500)
    return () => clearTimeout(timer)
  }, [toast])

  const handleOpenNewModal = () => {
    setEditingTransaction(null)
    setIsDrawerOpen(true)
  }

  const handleOpenEditModal = (transaction) => {
    setEditingTransaction(transaction)
    setIsDrawerOpen(true)
  }

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false)
    setEditingTransaction(null)
  }

  const handleSaveTransaction = (payload) => {
    if (editingTransaction) {
      setTransactions((prev) => {
        const updated = sortTransactions(
          prev.map((tx) =>
            tx.id === editingTransaction.id
              ? {
                  ...tx,
                  title: payload.title.trim(),
                  amount: Number(payload.amount),
                  type: payload.type,
                  category: payload.category,
                  date: payload.date,
                }
              : tx
          )
        )
        saveTransactionsToStorage(updated)
        return updated
      })
      showToast('success', 'Transaction updated (Demo Mode).')
      return true
    }

    const newRecord = createLocalTransaction(payload)
    setTransactions((prev) => {
      const updated = sortTransactions([newRecord, ...prev])
      saveTransactionsToStorage(updated)
      return updated
    })
    showToast('success', 'Transaction added (Demo Mode).')
    return true
  }

  const handleDeleteTransaction = (id) => {
    setTransactions((prev) => {
      const updated = prev.filter((tx) => tx.id !== id)
      saveTransactionsToStorage(updated)
      return updated
    })
    showToast('success', 'Transaction removed.')
  }

  const handleResetDemoData = () => {
    const seeded = sortTransactions(resetTransactionsInStorage())
    setTransactions(seeded)
    showToast('success', 'Demo data restored to initial seed.')
  }

  return (
    <div className="min-h-screen bg-[#F6F8FB] text-[#0F172A] transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <TopNav
        activeView={activeView}
        onSelectView={setActiveView}
        onOpenNewModal={handleOpenNewModal}
        onResetDemoData={handleResetDemoData}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 pt-7 pb-28 sm:px-6 md:pb-12 lg:px-8">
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
            onOpenNewModal={handleOpenNewModal}
            onEditTransaction={handleOpenEditModal}
            onDeleteTransaction={handleDeleteTransaction}
          />
        )}

        {activeView === 'analytics' && (
          <AnalyticsView transactions={transactions} isDark={isDark} />
        )}
      </main>

      {/* Slide-over New / Edit Transaction Drawer */}
      {isDrawerOpen && (
        <TransactionDrawer
          key={editingTransaction?.id || 'new'}
          initialTransaction={editingTransaction}
          onClose={handleCloseDrawer}
          onSubmit={handleSaveTransaction}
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
