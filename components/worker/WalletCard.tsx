'use client'

import { formatCurrency } from '@/lib/utils'

interface WalletCardProps {
  balance: number
}

export function WalletCard({ balance }: WalletCardProps) {
  return (
    <div className="bg-gradient-to-l from-indigo-600 to-indigo-500 rounded-xl p-6">
      <p className="text-white/80 text-sm mb-1">הארנק שלי</p>
      <p className="text-white text-2xl font-bold">{formatCurrency(balance)}</p>
      <p className="text-white/60 text-xs mt-1">סה״כ הכנסות</p>
    </div>
  )
}
