'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { WaiterIllustration } from '@/components/illustrations/WaiterIllustration'
import { VenueIllustration } from '@/components/illustrations/VenueIllustration'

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
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center gap-2 text-center"
      >
        <h1 className="text-4xl font-bold text-lobby-accent">לוֹבִּי</h1>
        <p className="text-lobby-text-secondary">הצוות שלך, תמיד מוכן</p>
      </motion.div>

      <div className="flex flex-col gap-4 w-full max-w-xs">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => handleSelect('worker')}
          className="bg-lobby-surface border border-lobby-border rounded-xl p-6 cursor-pointer flex flex-col items-center gap-3"
        >
          <WaiterIllustration className="w-24 h-24" />
          <span className="text-lobby-text-primary font-semibold text-lg">אני מלצר/ית</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.2 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => handleSelect('employer')}
          className="bg-lobby-surface border border-lobby-border rounded-xl p-6 cursor-pointer flex flex-col items-center gap-3"
        >
          <VenueIllustration className="w-24 h-24" />
          <span className="text-lobby-text-primary font-semibold text-lg">אני בעל/ת עסק</span>
        </motion.div>
      </div>
    </div>
  )
}
