'use client'

import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useStore } from '@/store/useStore'
import type { Toast } from '@/lib/types'

const BORDER_COLORS: Record<Toast['type'], string> = {
  success: '#22c55e',
  info: '#6366f1',
  warning: '#f59e0b',
}

function ToastItem({ toast }: { toast: Toast }) {
  const dismissToast = useStore((s) => s.dismissToast)

  useEffect(() => {
    const timer = setTimeout(() => {
      dismissToast(toast.id)
    }, 4000)
    return () => clearTimeout(timer)
  }, [toast.id, dismissToast])

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      onClick={() => dismissToast(toast.id)}
      className="bg-lobby-surface border border-lobby-border rounded-xl p-4 shadow-lg cursor-pointer min-w-72 max-w-sm"
      style={{ borderRightWidth: 4, borderRightColor: BORDER_COLORS[toast.type] }}
    >
      <p className="text-lobby-text-primary font-semibold text-sm">{toast.title}</p>
      <p className="text-lobby-text-secondary text-xs mt-0.5">{toast.message}</p>
    </motion.div>
  )
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const toasts = useStore((s) => s.toasts)

  return (
    <>
      {children}
      <div className="fixed top-4 left-4 z-50 flex flex-col gap-2 pointer-events-none">
        <AnimatePresence mode="sync">
          {toasts.map((toast) => (
            <div key={toast.id} className="pointer-events-auto">
              <ToastItem toast={toast} />
            </div>
          ))}
        </AnimatePresence>
      </div>
    </>
  )
}
