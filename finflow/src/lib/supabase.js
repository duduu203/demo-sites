import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim()
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim()

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

export const MOCK_TRANSACTIONS = [
  {
    id: 'mock-1',
    title: 'Stripe Payout — Enterprise Annual',
    amount: 24500.0,
    type: 'income',
    category: 'Subscription Revenue',
    date: '2026-12-18',
    created_at: '2026-12-18T14:20:00Z',
  },
  {
    id: 'mock-2',
    title: 'AWS Cloud Infrastructure',
    amount: 3420.5,
    type: 'expense',
    category: 'Infrastructure',
    date: '2026-12-16',
    created_at: '2026-12-16T09:15:00Z',
  },
  {
    id: 'mock-3',
    title: 'Engineering & Product Payroll',
    amount: 14200.0,
    type: 'expense',
    category: 'Payroll',
    date: '2026-12-15',
    created_at: '2026-12-15T08:00:00Z',
  },
  {
    id: 'mock-4',
    title: 'Northstar Labs — Consulting Retainer',
    amount: 8750.0,
    type: 'income',
    category: 'Consulting',
    date: '2026-12-12',
    created_at: '2026-12-12T16:45:00Z',
  },
  {
    id: 'mock-5',
    title: 'Figma, Linear & Vercel Team Plans',
    amount: 685.0,
    type: 'expense',
    category: 'Software & SaaS',
    date: '2026-12-10',
    created_at: '2026-12-10T11:30:00Z',
  },
  {
    id: 'mock-6',
    title: 'LinkedIn & Search Acquisition',
    amount: 2150.0,
    type: 'expense',
    category: 'Marketing',
    date: '2026-12-06',
    created_at: '2026-12-06T13:10:00Z',
  },
  {
    id: 'mock-7',
    title: 'Stripe Payout — Self-Serve MRR',
    amount: 16840.0,
    type: 'income',
    category: 'Subscription Revenue',
    date: '2026-11-28',
    created_at: '2026-11-28T15:00:00Z',
  },
  {
    id: 'mock-8',
    title: 'Engineering & Product Payroll',
    amount: 13800.0,
    type: 'expense',
    category: 'Payroll',
    date: '2026-11-15',
    created_at: '2026-11-15T08:00:00Z',
  },
  {
    id: 'mock-9',
    title: 'AWS Cloud Infrastructure',
    amount: 3180.25,
    type: 'expense',
    category: 'Infrastructure',
    date: '2026-11-14',
    created_at: '2026-11-14T10:20:00Z',
  },
  {
    id: 'mock-10',
    title: 'Helios Financial — Integration Fee',
    amount: 11200.0,
    type: 'income',
    category: 'Consulting',
    date: '2026-11-08',
    created_at: '2026-11-08T17:00:00Z',
  },
  {
    id: 'mock-11',
    title: 'Q4 Legal & Accounting Review',
    amount: 1950.0,
    type: 'expense',
    category: 'Operations',
    date: '2026-11-04',
    created_at: '2026-11-04T12:00:00Z',
  },
  {
    id: 'mock-12',
    title: 'Stripe Payout — October MRR',
    amount: 21400.0,
    type: 'income',
    category: 'Subscription Revenue',
    date: '2026-10-25',
    created_at: '2026-10-25T14:30:00Z',
  },
  {
    id: 'mock-13',
    title: 'Engineering & Product Payroll',
    amount: 13500.0,
    type: 'expense',
    category: 'Payroll',
    date: '2026-10-15',
    created_at: '2026-10-15T08:00:00Z',
  },
  {
    id: 'mock-14',
    title: 'Team Offsite & Flights',
    amount: 2840.0,
    type: 'expense',
    category: 'Travel',
    date: '2026-10-09',
    created_at: '2026-10-09T18:10:00Z',
  },
  {
    id: 'mock-15',
    title: 'Stripe Payout — September MRR',
    amount: 19650.0,
    type: 'income',
    category: 'Subscription Revenue',
    date: '2026-09-24',
    created_at: '2026-09-24T14:00:00Z',
  },
  {
    id: 'mock-16',
    title: 'Treasury Yield Dividend',
    amount: 1420.0,
    type: 'income',
    category: 'Investments',
    date: '2026-09-18',
    created_at: '2026-09-18T09:00:00Z',
  },
  {
    id: 'mock-17',
    title: 'Engineering & Product Payroll',
    amount: 12900.0,
    type: 'expense',
    category: 'Payroll',
    date: '2026-09-15',
    created_at: '2026-09-15T08:00:00Z',
  },
  {
    id: 'mock-18',
    title: 'AWS & Datadog Observability',
    amount: 2910.0,
    type: 'expense',
    category: 'Infrastructure',
    date: '2026-09-12',
    created_at: '2026-09-12T10:00:00Z',
  },
  {
    id: 'mock-19',
    title: 'Stripe Payout — August MRR',
    amount: 18200.0,
    type: 'income',
    category: 'Subscription Revenue',
    date: '2026-08-26',
    created_at: '2026-08-26T14:00:00Z',
  },
  {
    id: 'mock-20',
    title: 'Engineering & Product Payroll',
    amount: 12500.0,
    type: 'expense',
    category: 'Payroll',
    date: '2026-08-15',
    created_at: '2026-08-15T08:00:00Z',
  },
  {
    id: 'mock-21',
    title: 'Performance Marketing Campaigns',
    amount: 1890.0,
    type: 'expense',
    category: 'Marketing',
    date: '2026-08-10',
    created_at: '2026-08-10T11:45:00Z',
  },
  {
    id: 'mock-22',
    title: 'Stripe Payout — July MRR',
    amount: 16900.0,
    type: 'income',
    category: 'Subscription Revenue',
    date: '2026-07-25',
    created_at: '2026-07-25T15:10:00Z',
  },
  {
    id: 'mock-23',
    title: 'Engineering & Product Payroll',
    amount: 12200.0,
    type: 'expense',
    category: 'Payroll',
    date: '2026-07-15',
    created_at: '2026-07-15T08:00:00Z',
  },
  {
    id: 'mock-24',
    title: 'SaaS Licenses & Security Audit',
    amount: 1640.0,
    type: 'expense',
    category: 'Software & SaaS',
    date: '2026-07-08',
    created_at: '2026-07-08T10:30:00Z',
  },
]

export async function fetchTransactions() {
  if (!supabase) {
    return { data: MOCK_TRANSACTIONS, mode: 'demo', error: null }
  }

  const { data, error } = await supabase
    .from('transactions')
    .select('id, title, amount, type, category, date, created_at')
    .order('date', { ascending: false })
    .order('created_at', { ascending: false })

  if (error) {
    return {
      data: MOCK_TRANSACTIONS,
      mode: 'demo',
      error: error.message || 'Unable to reach Supabase',
    }
  }

  const normalized = (data || []).map((row) => ({
    ...row,
    amount: Number(row.amount) || 0,
  }))

  return { data: normalized, mode: 'live', error: null }
}

export async function insertTransaction(payload, isLive) {
  const cleanPayload = {
    title: payload.title.trim(),
    amount: Number(payload.amount),
    type: payload.type,
    category: payload.category,
    date: payload.date,
  }

  if (!supabase || !isLive) {
    const localRecord = {
      id: `local-${crypto.randomUUID ? crypto.randomUUID() : Date.now()}`,
      ...cleanPayload,
      created_at: new Date().toISOString(),
    }
    return { data: localRecord, error: null }
  }

  const { data, error } = await supabase
    .from('transactions')
    .insert([cleanPayload])
    .select('id, title, amount, type, category, date, created_at')
    .single()

  if (error) {
    return { data: null, error: error.message || 'Failed to save transaction' }
  }

  return {
    data: { ...data, amount: Number(data.amount) || 0 },
    error: null,
  }
}

export async function removeTransaction(id, isLive) {
  if (!supabase || !isLive) {
    return { error: null }
  }

  const { error } = await supabase.from('transactions').delete().eq('id', id)

  if (error) {
    return { error: error.message || 'Failed to delete transaction' }
  }

  return { error: null }
}
