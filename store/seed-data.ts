import type { User, WorkerProfile, LobbyEvent, Application, Wallet, Notification } from '@/lib/types'
import { generateId } from '@/lib/utils'

function relativeDate(offsetDays: number): string {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  return d.toISOString().split('T')[0]
}

export function getSeedData(): {
  users: User[]
  workerProfiles: WorkerProfile[]
  events: LobbyEvent[]
  applications: Application[]
  wallets: Wallet[]
  notifications: Notification[]
} {
  // ─── Users ───────────────────────────────────────────────────────────────
  const employer: User = {
    id: 'employer-1',
    name: 'מיכל שמעוני',
    role: 'employer',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=מיכל',
    createdAt: new Date().toISOString(),
  }

  const workerUsers: User[] = [
    { id: 'worker-1', name: 'דני כהן',    role: 'worker', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=דני',  createdAt: new Date().toISOString() },
    { id: 'worker-2', name: 'שירה לוי',   role: 'worker', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=שירה', createdAt: new Date().toISOString() },
    { id: 'worker-3', name: 'עומר אברהם', role: 'worker', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=עומר', createdAt: new Date().toISOString() },
    { id: 'worker-4', name: 'נועה מזרחי', role: 'worker', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=נועה', createdAt: new Date().toISOString() },
    { id: 'worker-5', name: 'יוסי פרץ',   role: 'worker', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=יוסי', createdAt: new Date().toISOString() },
  ]

  // ─── Worker Profiles ─────────────────────────────────────────────────────
  const workerProfiles: WorkerProfile[] = [
    {
      userId: 'worker-1',
      availability: [
        { date: relativeDate(1), hours: { from: '16:00', to: '23:00' } },
        { date: relativeDate(3), hours: { from: '18:00', to: '23:59' } },
        { date: relativeDate(8), hours: { from: '16:00', to: '23:00' } },
      ],
      preferredZone: 'תל אביב',
      location: { lat: 32.0853, lng: 34.7818 },
      rating: 4.8,
      completedShifts: 32,
    },
    {
      userId: 'worker-2',
      availability: [
        { date: relativeDate(2), hours: { from: '15:00', to: '23:00' } },
        { date: relativeDate(4), hours: { from: '18:00', to: '23:59' } },
        { date: relativeDate(9), hours: { from: '15:00', to: '23:00' } },
      ],
      preferredZone: 'הרצליה',
      location: { lat: 32.1629, lng: 34.7913 },
      rating: 5.0,
      completedShifts: 47,
    },
    {
      userId: 'worker-3',
      availability: [
        { date: relativeDate(1), hours: { from: '08:00', to: '20:00' } },
        { date: relativeDate(5), hours: { from: '10:00', to: '22:00' } },
        { date: relativeDate(10), hours: { from: '08:00', to: '20:00' } },
      ],
      preferredZone: 'רמת גן',
      location: { lat: 32.0880, lng: 34.8100 },
      rating: 4.2,
      completedShifts: 18,
    },
    {
      userId: 'worker-4',
      availability: [
        { date: relativeDate(2), hours: { from: '17:00', to: '23:59' } },
        { date: relativeDate(6), hours: { from: '18:00', to: '23:59' } },
        { date: relativeDate(11), hours: { from: '17:00', to: '23:59' } },
      ],
      preferredZone: 'פתח תקווה',
      location: { lat: 32.0873, lng: 34.8878 },
      rating: 3.5,
      completedShifts: 8,
    },
    {
      userId: 'worker-5',
      availability: [
        { date: relativeDate(3), hours: { from: '16:00', to: '23:00' } },
        { date: relativeDate(7), hours: { from: '14:00', to: '22:00' } },
        { date: relativeDate(12), hours: { from: '16:00', to: '23:00' } },
      ],
      preferredZone: 'ראשון לציון',
      location: { lat: 31.9642, lng: 34.8047 },
      rating: 4.5,
      completedShifts: 25,
    },
  ]

  // ─── Events ───────────────────────────────────────────────────────────────
  const weddingId = generateId()
  const conferenceId = generateId()
  const galaId = generateId()

  const events: LobbyEvent[] = [
    {
      id: weddingId,
      employerId: 'employer-1',
      title: 'חתונה של דנה ויובל',
      type: 'wedding',
      date: relativeDate(1),
      startTime: '18:00',
      endTime: '23:59',
      location: { city: 'תל אביב', address: 'הילטון תל אביב', lat: 32.0853, lng: 34.7682 },
      workersNeeded: 5,
      hourlyRate: 55,
      dressCode: 'formal',
      status: 'open',
      createdAt: new Date().toISOString(),
    },
    {
      id: conferenceId,
      employerId: 'employer-1',
      title: 'כנס הייטק שנתי',
      type: 'conference',
      date: relativeDate(5),
      startTime: '09:00',
      endTime: '18:00',
      location: { city: 'תל אביב', address: 'אקספו תל אביב', lat: 32.1057, lng: 34.7968 },
      workersNeeded: 8,
      hourlyRate: 50,
      dressCode: 'business casual',
      status: 'open',
      createdAt: new Date().toISOString(),
    },
    {
      id: galaId,
      employerId: 'employer-1',
      title: 'ערב גאלה פרטי',
      type: 'private',
      date: relativeDate(2),
      startTime: '19:00',
      endTime: '23:59',
      location: { city: 'הרצליה', address: 'מרינה הרצליה', lat: 32.1629, lng: 34.7913 },
      workersNeeded: 3,
      hourlyRate: 65,
      dressCode: 'black tie',
      status: 'open',
      createdAt: new Date().toISOString(),
    },
  ]

  // ─── Applications ─────────────────────────────────────────────────────────
  const applications: Application[] = [
    { id: generateId(), eventId: weddingId,    workerId: 'worker-1', status: 'accepted', appliedAt: new Date().toISOString() },
    { id: generateId(), eventId: weddingId,    workerId: 'worker-2', status: 'accepted', appliedAt: new Date().toISOString() },
    { id: generateId(), eventId: conferenceId, workerId: 'worker-3', status: 'pending',  appliedAt: new Date().toISOString() },
    { id: generateId(), eventId: galaId,       workerId: 'worker-4', status: 'accepted', appliedAt: new Date().toISOString() },
    { id: generateId(), eventId: galaId,       workerId: 'worker-5', status: 'pending',  appliedAt: new Date().toISOString() },
  ]

  // ─── Wallets ──────────────────────────────────────────────────────────────
  const wallets: Wallet[] = [
    {
      userId: 'worker-1',
      balance: 6300,
      transactions: [
        { amount: 2750, date: relativeDate(-14), eventTitle: 'חתונת רובינשטיין', type: 'earning' },
        { amount: 1980, date: relativeDate(-21), eventTitle: 'כנס עסקי', type: 'earning' },
        { amount: -2000, date: relativeDate(-7), eventTitle: '', type: 'withdrawal' },
        { amount: 3570, date: relativeDate(-30), eventTitle: 'אירוע חברה', type: 'earning' },
      ],
    },
    {
      userId: 'worker-2',
      balance: 8750,
      transactions: [
        { amount: 3250, date: relativeDate(-10), eventTitle: 'גאלה ים תיכוני', type: 'earning' },
        { amount: 2600, date: relativeDate(-18), eventTitle: 'חתונת לוי', type: 'earning' },
        { amount: 1900, date: relativeDate(-25), eventTitle: 'אירוע הרצליה', type: 'earning' },
        { amount: -3000, date: relativeDate(-5), eventTitle: '', type: 'withdrawal' },
        { amount: 4000, date: relativeDate(-35), eventTitle: 'ועידה שנתית', type: 'earning' },
      ],
    },
    {
      userId: 'worker-3',
      balance: 3200,
      transactions: [
        { amount: 1800, date: relativeDate(-12), eventTitle: 'כנס הייטק', type: 'earning' },
        { amount: 1400, date: relativeDate(-20), eventTitle: 'אירוע משרדי', type: 'earning' },
        { amount: -1500, date: relativeDate(-8), eventTitle: '', type: 'withdrawal' },
        { amount: 1500, date: relativeDate(-28), eventTitle: 'אירוע רמת גן', type: 'earning' },
      ],
    },
    {
      userId: 'worker-4',
      balance: 2400,
      transactions: [
        { amount: 1300, date: relativeDate(-15), eventTitle: 'חתונה פרטית', type: 'earning' },
        { amount: 1100, date: relativeDate(-22), eventTitle: 'אירוע פתח תקווה', type: 'earning' },
        { amount: 1000, date: relativeDate(-32), eventTitle: 'גאלה ראשון', type: 'earning' },
      ],
    },
    {
      userId: 'worker-5',
      balance: 5100,
      transactions: [
        { amount: 2200, date: relativeDate(-11), eventTitle: 'אירוע ראשון לציון', type: 'earning' },
        { amount: 1650, date: relativeDate(-19), eventTitle: 'חתונת פרץ', type: 'earning' },
        { amount: -1500, date: relativeDate(-6), eventTitle: '', type: 'withdrawal' },
        { amount: 2750, date: relativeDate(-27), eventTitle: 'כנס דרום', type: 'earning' },
      ],
    },
  ]

  // ─── Notifications ────────────────────────────────────────────────────────
  const notifications: Notification[] = []

  return {
    users: [employer, ...workerUsers],
    workerProfiles,
    events,
    applications,
    wallets,
    notifications,
  }
}
