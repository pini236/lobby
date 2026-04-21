'use client'

import { useRouter } from 'next/navigation'
import { Bell } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/store/useStore'

export function NotificationBell() {
  const router = useRouter()
  const currentUser = useStore((s) => s.currentUser)
  const notifications = useStore((s) => s.notifications)

  if (!currentUser) return null

  const unreadCount = notifications.filter(
    (n) => n.userId === currentUser.id && !n.read
  ).length

  const handleClick = () => {
    router.push(`/${currentUser.role}/notifications`)
  }

  return (
    <button
      onClick={handleClick}
      className="relative p-2 text-lobby-text-secondary hover:text-lobby-text-primary transition-colors"
      aria-label="התראות"
    >
      <Bell size={24} />
      <AnimatePresence>
        {unreadCount > 0 && (
          <motion.span
            key={unreadCount}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="absolute top-0.5 right-0.5 min-w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center px-1 leading-none"
          >
            {unreadCount}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  )
}
