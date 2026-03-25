'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export default function RegisterPage() {
  const router = useRouter()
  const selectedRole = useStore((s) => s.selectedRole)
  const [name, setName] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!selectedRole) {
      router.replace('/')
    }
  }, [selectedRole, router])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  function handleSubmit() {
    if (!name.trim() || !selectedRole) return
    useStore.getState().register(name.trim())
    router.push(`/${selectedRole}/dashboard`)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-lobby-bg px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col gap-6 w-full max-w-xs"
      >
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold text-lobby-text-primary text-center">
            ?מה השם שלך
          </h1>
        </div>

        <Input
          ref={inputRef}
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="שם מלא"
          className="text-center text-lobby-text-primary bg-lobby-surface border-lobby-border"
        />

        <Button
          onClick={handleSubmit}
          disabled={!name.trim()}
          className="w-full"
        >
          בוא/י נתחיל
        </Button>
      </motion.div>
    </div>
  )
}
