'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, MapPin, Calendar, Bell, User, List, PlusCircle } from 'lucide-react'

interface Tab {
  label: string
  href: string
  icon: React.ReactNode
}

const workerTabs: Tab[] = [
  { label: 'ראשי', href: '/worker/dashboard', icon: <Home size={20} /> },
  { label: 'מפה', href: '/worker/map', icon: <MapPin size={20} /> },
  { label: 'זמינות', href: '/worker/availability', icon: <Calendar size={20} /> },
  { label: 'התראות', href: '/worker/notifications', icon: <Bell size={20} /> },
  { label: 'פרופיל', href: '/worker/profile', icon: <User size={20} /> },
]

const employerTabs: Tab[] = [
  { label: 'ראשי', href: '/employer/dashboard', icon: <Home size={20} /> },
  { label: 'אירועים', href: '/employer/events', icon: <List size={20} /> },
  { label: 'חדש', href: '/employer/create-event', icon: <PlusCircle size={20} /> },
  { label: 'התראות', href: '/employer/notifications', icon: <Bell size={20} /> },
  { label: 'פרופיל', href: '/employer/profile', icon: <User size={20} /> },
]

interface BottomNavProps {
  role: 'worker' | 'employer'
}

export function BottomNav({ role }: BottomNavProps) {
  const pathname = usePathname()
  const tabs = role === 'worker' ? workerTabs : employerTabs

  return (
    <nav className="fixed bottom-0 w-full bg-lobby-surface border-t border-lobby-border h-16 z-40">
      <div className="flex h-full">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href || pathname.startsWith(tab.href + '/')
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-1 flex-col items-center justify-center gap-1 transition-colors ${
                isActive
                  ? 'text-lobby-accent'
                  : 'text-lobby-text-secondary hover:text-lobby-text-primary'
              }`}
            >
              {tab.icon}
              <span className="text-xs">{tab.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
