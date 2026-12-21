import {
  ArrowLeftRight,
  BarChart3,
  LayoutGrid,
  Moon,
  Plus,
  Sun,
  Waves,
} from 'lucide-react'

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
]

export default function TopNav({
  activeView,
  onSelectView,
  onOpenNewModal,
  dataMode,
  isLoading,
  isDark,
  onToggleTheme,
}) {
  const isLive = dataMode === 'live'

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-gray-200/90 bg-white/90 backdrop-blur-md transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => onSelectView('overview')}
            className="flex shrink-0 items-center gap-2 text-left focus:outline-none sm:gap-2.5"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-white shadow-xs transition-colors dark:bg-slate-100 dark:text-slate-950 sm:h-9 sm:w-9">
              <Waves className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.2} />
            </span>
            <span className="flex flex-col">
              <span className="font-display text-base font-bold leading-none tracking-tight text-[#0F172A] dark:text-slate-100">
                FinFlow
              </span>
              <span className="mt-0.5 hidden text-[11px] font-medium leading-none text-[#64748B] dark:text-slate-400 sm:block">
                Treasury & Analytics
              </span>
            </span>
          </button>

          {/* Center Pill View Switcher (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-gray-200/90 bg-[#F6F8FB] p-1 transition-colors duration-200 dark:border-slate-800 dark:bg-slate-950 md:flex"
          >
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const active = activeView === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectView(id)}
                  className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                    active
                      ? 'bg-[#0F172A] text-white shadow-xs dark:bg-slate-100 dark:text-slate-950'
                      : 'text-[#64748B] hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </button>
              )
            })}
          </nav>

          {/* Right Actions: Live DB Status + Theme Toggle + New Transaction */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <div
              title={
                isLive
                  ? 'Connected to Supabase transactions table'
                  : 'Running with local in-memory demo data'
              }
              className={`hidden items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors sm:inline-flex ${
                isLoading
                  ? 'border-gray-200 bg-gray-50 text-[#64748B] dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400'
                  : isLive
                    ? 'border-emerald-200/90 bg-emerald-50/80 text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/15 dark:text-emerald-400'
                    : 'border-amber-200/90 bg-amber-50/80 text-amber-700 dark:border-amber-500/25 dark:bg-amber-500/15 dark:text-amber-300'
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isLoading
                    ? 'animate-pulse bg-slate-400'
                    : isLive
                      ? 'bg-emerald-500 dark:bg-emerald-400'
                      : 'bg-amber-500 dark:bg-amber-400'
                }`}
              />
              <span>
                {isLoading ? 'Syncing…' : isLive ? 'Live DB' : 'Demo Mode'}
              </span>
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-white text-[#64748B] shadow-xs transition-colors hover:bg-[#F6F8FB] hover:text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-slate-900/15 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 dark:focus:ring-slate-100/20"
            >
              {isDark ? (
                <Sun className="h-4 w-4" strokeWidth={2} />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={2} />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenNewModal}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#0F172A] px-3 py-2 text-xs font-medium text-white shadow-xs transition-colors hover:bg-[#1E293B] focus:outline-none focus:ring-2 focus:ring-slate-900/20 focus:ring-offset-2 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white dark:focus:ring-slate-100/25 dark:focus:ring-offset-slate-900 sm:px-4 sm:text-sm"
            >
              <Plus className="h-4 w-4 shrink-0" strokeWidth={2.25} />
              <span className="hidden sm:inline">New Transaction</span>
              <span className="sm:hidden">New</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Pill Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-3 bottom-3 z-30 flex items-center justify-between gap-1 rounded-2xl border border-gray-200 bg-white/95 p-1 shadow-lg shadow-slate-900/5 backdrop-blur-md transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900/95 dark:shadow-black/30 sm:inset-x-4 sm:bottom-4 sm:p-1.5 md:hidden"
      >
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const active = activeView === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectView(id)}
              className={`flex min-w-0 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-xl px-2 py-2 text-[11px] font-semibold transition-all sm:gap-1.5 sm:px-3 sm:py-2.5 sm:text-xs ${
                active
                  ? 'bg-[#0F172A] text-white shadow-xs dark:bg-slate-100 dark:text-slate-950'
                  : 'text-[#64748B] hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              <span className="truncate">{label}</span>
            </button>
          )
        })}
      </nav>
    </>
  )
}
