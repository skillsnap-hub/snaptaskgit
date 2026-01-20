'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import type { Job, User, Helper, Address } from './types'
import { mockUser, mockJobs, mockHelpers } from './mock-data'

type AppContextType = {
  user: User
  jobs: Job[]
  helpers: Helper[]
  activeJob: Job | null
  setActiveJob: (job: Job | null) => void
  addJob: (job: Job) => void
  updateJobStatus: (jobId: string, status: Job['status']) => void
  selectedAddress: Address | null
  setSelectedAddress: (address: Address | null) => void
  isAuthenticated: boolean
  login: () => void
  logout: () => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [user] = useState<User>(mockUser)
  const [jobs, setJobs] = useState<Job[]>(mockJobs)
  const [helpers] = useState<Helper[]>(mockHelpers)
  const [activeJob, setActiveJob] = useState<Job | null>(mockJobs.find(j => j.status === 'en_route') || null)
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(mockUser.addresses[0])
  const [isAuthenticated, setIsAuthenticated] = useState(true)

  const addJob = (job: Job) => {
    setJobs(prev => [job, ...prev])
  }

  const updateJobStatus = (jobId: string, status: Job['status']) => {
    setJobs(prev => prev.map(j => j.id === jobId ? { ...j, status } : j))
    if (activeJob?.id === jobId) {
      setActiveJob(prev => prev ? { ...prev, status } : null)
    }
  }

  const login = () => setIsAuthenticated(true)
  const logout = () => setIsAuthenticated(false)

  return (
    <AppContext.Provider value={{
      user,
      jobs,
      helpers,
      activeJob,
      setActiveJob,
      addJob,
      updateJobStatus,
      selectedAddress,
      setSelectedAddress,
      isAuthenticated,
      login,
      logout
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}
