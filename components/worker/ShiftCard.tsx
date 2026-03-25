'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import { formatCurrency, formatDate } from '@/lib/utils'
import type { LobbyEvent, Application } from '@/lib/types'

interface ShiftCardProps {
  event: LobbyEvent
  application: Application
}

const STATUS_CONFIG = {
  pending: { label: 'ממתין', className: 'bg-amber-500/20 text-amber-400 border-0' },
  accepted: { label: 'מאושר', className: 'bg-green-500/20 text-green-400 border-0' },
  rejected: { label: 'נדחה', className: 'bg-red-500/20 text-red-400 border-0' },
  completed: { label: 'הושלם', className: 'bg-gray-500/20 text-gray-400 border-0' },
}

const TYPE_LABELS: Record<string, string> = {
  wedding: 'חתונה',
  corporate: 'ארגוני',
  private: 'פרטי',
  conference: 'כנס',
}

export function ShiftCard({ event, application }: ShiftCardProps) {
  const [dialogOpen, setDialogOpen] = useState(false)

  const today = new Date().toISOString().split('T')[0]
  const isPast = event.date < today || event.status === 'completed'
  const statusKey = isPast && application.status === 'accepted' ? 'completed' : application.status
  const statusConfig = STATUS_CONFIG[statusKey] ?? STATUS_CONFIG.pending

  return (
    <>
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.15 }}
        onClick={() => setDialogOpen(true)}
        className="cursor-pointer"
      >
        <Card className="bg-lobby-surface border-lobby-border p-4 flex flex-col gap-2">
          <div className="flex items-start justify-between gap-2">
            <p className="text-lobby-text-primary font-medium text-sm leading-tight flex-1">
              {event.title}
            </p>
            <Badge variant="outline" className={statusConfig.className}>
              {statusConfig.label}
            </Badge>
          </div>
          <p className="text-xs text-lobby-text-secondary">
            {formatDate(event.date)} · {event.startTime}–{event.endTime}
          </p>
          <div className="flex items-center justify-between">
            <p className="text-xs text-lobby-text-secondary">{event.location.city}</p>
            <p className="text-xs font-semibold text-lobby-accent">
              {formatCurrency(event.hourlyRate)}/שעה
            </p>
          </div>
        </Card>
      </motion.div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-lobby-surface border-lobby-border text-lobby-text-primary">
          <DialogHeader>
            <DialogTitle className="text-lobby-text-primary">{event.title}</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-lobby-accent/20 text-lobby-accent border-0">
                {TYPE_LABELS[event.type] ?? event.type}
              </Badge>
              <Badge variant="outline" className={statusConfig.className}>
                {statusConfig.label}
              </Badge>
            </div>
            <Separator className="bg-lobby-border" />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-lobby-text-secondary mb-0.5">תאריך</p>
                <p className="text-sm text-lobby-text-primary">{formatDate(event.date)}</p>
              </div>
              <div>
                <p className="text-xs text-lobby-text-secondary mb-0.5">שעות</p>
                <p className="text-sm text-lobby-text-primary">{event.startTime}–{event.endTime}</p>
              </div>
              <div>
                <p className="text-xs text-lobby-text-secondary mb-0.5">עיר</p>
                <p className="text-sm text-lobby-text-primary">{event.location.city}</p>
              </div>
              <div>
                <p className="text-xs text-lobby-text-secondary mb-0.5">כתובת</p>
                <p className="text-sm text-lobby-text-primary">{event.location.address}</p>
              </div>
              <div>
                <p className="text-xs text-lobby-text-secondary mb-0.5">שכר לשעה</p>
                <p className="text-sm font-semibold text-lobby-accent">
                  {formatCurrency(event.hourlyRate)}
                </p>
              </div>
              <div>
                <p className="text-xs text-lobby-text-secondary mb-0.5">קוד לבוש</p>
                <p className="text-sm text-lobby-text-primary">{event.dressCode}</p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
