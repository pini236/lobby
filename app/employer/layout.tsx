'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useStore } from '@/store/useStore'
import { BottomNav } from '@/components/nav/BottomNav'
import { NotificationBell } from '@/components/notifications/NotificationBell'

export default function EmployerLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const currentUser = useStore((s) => s.currentUser)

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'employer') {
      router.replace('/')
    }
  }, [currentUser, router])

  if (!currentUser || currentUser.role !== 'employer') return null

  return (
    <>
      <header className="fixed top-0 w-full h-14 bg-lobby-surface border-b border-lobby-border flex items-center justify-between px-4 z-40">
        <NotificationBell />
        <span className="text-lobby-accent font-bold text-lg">לוֹבִּי</span>
      </header>
      <main className="pt-14 pb-20 min-h-screen bg-lobby-bg">{children}</main>
      <BottomNav role="employer" />
    </>
  )
}
