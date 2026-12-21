import {
  Briefcase,
  Building2,
  Layers,
  Megaphone,
  Plane,
  Receipt,
  Repeat,
  Server,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react'
import { getCategoryMeta } from '../utils/formatters'

const ICON_MAP = {
  repeat: Repeat,
  briefcase: Briefcase,
  'trending-up': TrendingUp,
  wallet: Wallet,
  users: Users,
  server: Server,
  layers: Layers,
  megaphone: Megaphone,
  building: Building2,
  plane: Plane,
  receipt: Receipt,
}

export default function CategoryIcon({ category, className = 'h-4 w-4' }) {
  const meta = getCategoryMeta(category)
  const IconComponent = ICON_MAP[meta.icon] || Receipt
  return <IconComponent className={className} />
}
