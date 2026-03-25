'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { UtensilsCrossed, Building2 } from 'lucide-react'
import { useStore } from '@/store/useStore'

export default function SplashPage() {
  const router = useRouter()
  const currentUser = useStore((s) => s.currentUser)

  useEffect(() => {
    if (currentUser) {
      router.replace(`/${currentUser.role}/dashboard`)
    }
  }, [currentUser, router])

  function handleSelect(role: 'worker' | 'employer') {
    useStore.getState().setRole(role)
    router.push('/register')
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-lobby-bg px-6 gap-10">
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-4xl font-bold text-lobby-accent">לוֹבִּי</h1>
        <p className="text-lobby-text-secondary">הצוות שלך, תמיד מוכן</p>
      </div>

      <div className="flex flex-col gap-4 w-full max-w-xs">
        <motion.div
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => handleSelect('worker')}
          className="bg-lobby-surface border border-lobby-border rounded-xl p-6 cursor-pointer flex flex-col items-center gap-3"
        >
          <UtensilsCrossed size={32} className="text-lobby-accent" />
          <span className="text-lobby-text-primary font-semibold text-lg">אני מלצר/ית</span>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => handleSelect('employer')}
          className="bg-lobby-surface border border-lobby-border rounded-xl p-6 cursor-pointer flex flex-col items-center gap-3"
        >
          <Building2 size={32} className="text-lobby-accent" />
          <span className="text-lobby-text-primary font-semibold text-lg">אני בעל/ת עסק</span>
        </motion.div>
      </div>
    </div>
  )
}
