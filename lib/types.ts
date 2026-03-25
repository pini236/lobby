export interface User {
  id: string
  name: string
  role: 'worker' | 'employer'
  avatar: string
  createdAt: string
}

export interface WorkerProfile {
  userId: string
  availability: { date: string; hours: { from: string; to: string } }[]
  preferredZone: string
  location: { lat: number; lng: number }
  rating: number
  completedShifts: number
}

export interface LobbyEvent {
  id: string
  employerId: string
  title: string
  type: 'wedding' | 'corporate' | 'private' | 'conference'
  date: string
  startTime: string
  endTime: string
  location: { city: string; address: string; lat: number; lng: number }
  workersNeeded: number
  hourlyRate: number
  dressCode: string
  status: 'open' | 'filled' | 'completed'
  createdAt: string
}

export interface Application {
  id: string
  eventId: string
  workerId: string
  status: 'pending' | 'accepted' | 'rejected'
  appliedAt: string
}

export interface Notification {
  id: string
  userId: string
  type: 'new_event' | 'application_received' | 'application_accepted' | 'application_rejected'
  title: string
  message: string
  eventId: string
  read: boolean
  createdAt: string
}

export interface WalletTransaction {
  amount: number
  date: string
  eventTitle: string
  type: 'earning' | 'withdrawal'
}

export interface Wallet {
  userId: string
  balance: number
  transactions: WalletTransaction[]
}

export interface Toast {
  id: string
  title: string
  message: string
  type: 'success' | 'info' | 'warning'
  createdAt: number
}

export type Coordinates = { lat: number; lng: number }
