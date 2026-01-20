'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useApp } from '@/lib/app-context'
import { BottomNavigation } from '@/components/bottom-navigation'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { 
  Clock, 
  CheckCircle, 
  XCircle, 
  MapPin, 
  ChevronRight,
  Calendar,
  AlertCircle
} from 'lucide-react'

type FilterType = 'all' | 'active' | 'completed' | 'cancelled'

const statusIcons = {
  pending: <Clock className="w-4 h-4 text-warning" />,
  accepted: <Clock className="w-4 h-4 text-primary" />,
  en_route: <Clock className="w-4 h-4 text-primary" />,
  arrived: <CheckCircle className="w-4 h-4 text-success" />,
  in_progress: <Clock className="w-4 h-4 text-success" />,
  completed: <CheckCircle className="w-4 h-4 text-success" />,
  cancelled: <XCircle className="w-4 h-4 text-destructive" />,
}

const statusLabels = {
  pending: 'Finding helper',
  accepted: 'Helper assigned',
  en_route: 'On the way',
  arrived: 'Helper arrived',
  in_progress: 'In progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
}

export default function OrdersPage() {
  const { jobs } = useApp()
  const [filter, setFilter] = useState<FilterType>('all')

  const filteredJobs = jobs.filter(job => {
    if (filter === 'all') return true
    if (filter === 'active') return ['pending', 'accepted', 'en_route', 'arrived', 'in_progress'].includes(job.status)
    if (filter === 'completed') return job.status === 'completed'
    if (filter === 'cancelled') return job.status === 'cancelled'
    return true
  })

  const activeCount = jobs.filter(j => ['pending', 'accepted', 'en_route', 'arrived', 'in_progress'].includes(j.status)).length
  const completedCount = jobs.filter(j => j.status === 'completed').length

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="px-4 py-4">
          <h1 className="text-2xl font-bold text-foreground">My Orders</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {activeCount} active, {completedCount} completed
          </p>
        </div>
        
        {/* Filter tabs */}
        <div className="flex gap-2 px-4 pb-4 overflow-x-auto">
          {[
            { key: 'all', label: 'All' },
            { key: 'active', label: 'Active' },
            { key: 'completed', label: 'Completed' },
            { key: 'cancelled', label: 'Cancelled' },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setFilter(key as FilterType)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                filter === key
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      <div className="p-4">
        {filteredJobs.length > 0 ? (
          <div className="space-y-3">
            {filteredJobs.map((job) => {
              const initials = job.helper?.name.split(' ').map(n => n[0]).join('') || '?'
              const isActive = ['pending', 'accepted', 'en_route', 'arrived', 'in_progress'].includes(job.status)
              
              return (
                <Link
                  key={job.id}
                  href={isActive ? `/track/${job.id}` : `/orders/${job.id}`}
                  className="block p-4 bg-card rounded-xl border border-border hover:border-primary/30 transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-foreground">{job.title}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        {statusIcons[job.status]}
                        <span className="text-sm text-muted-foreground">
                          {statusLabels[job.status]}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(job.scheduledDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {job.scheduledTime}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    {job.helper ? (
                      <div className="flex items-center gap-2">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                            {initials}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-medium text-foreground">{job.helper.name}</span>
                      </div>
                    ) : (
                      <span className="text-sm text-muted-foreground">Searching for helper...</span>
                    )}
                    <span className="font-semibold text-foreground">${job.estimatedPrice}</span>
                  </div>
                </Link>
              )
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">No orders yet</h3>
            <p className="text-muted-foreground mb-6">
              {filter === 'all' 
                ? "You haven't booked any tasks yet" 
                : `No ${filter} orders`}
            </p>
            <Button asChild>
              <Link href="/">Book a task</Link>
            </Button>
          </div>
        )}
      </div>

      <BottomNavigation />
    </div>
  )
}
