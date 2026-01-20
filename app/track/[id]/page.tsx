'use client'

import { use, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useApp } from '@/lib/app-context'
import { mockJobs, mockHelpers } from '@/lib/mock-data'
import type { Job, JobStatus } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { 
  ArrowLeft, 
  Phone, 
  MessageCircle, 
  MapPin, 
  Clock, 
  CheckCircle,
  Navigation,
  Star,
  X
} from 'lucide-react'

const statusConfig: Record<JobStatus, { label: string; description: string; color: string }> = {
  pending: { 
    label: 'Finding a helper', 
    description: 'We are matching you with the best helper nearby',
    color: 'bg-warning'
  },
  accepted: { 
    label: 'Helper assigned', 
    description: 'Your helper is preparing to head your way',
    color: 'bg-primary'
  },
  en_route: { 
    label: 'On the way', 
    description: 'Your helper is heading to your location',
    color: 'bg-primary'
  },
  arrived: { 
    label: 'Helper arrived', 
    description: 'Your helper has arrived at the location',
    color: 'bg-success'
  },
  in_progress: { 
    label: 'Task in progress', 
    description: 'Your helper is working on your task',
    color: 'bg-success'
  },
  completed: { 
    label: 'Task completed', 
    description: 'Your task has been completed successfully',
    color: 'bg-success'
  },
  cancelled: { 
    label: 'Cancelled', 
    description: 'This task has been cancelled',
    color: 'bg-destructive'
  }
}

export default function TrackingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const { activeJob, updateJobStatus, setActiveJob } = useApp()
  
  // Find job from mock data or active job
  const initialJob = mockJobs.find(j => j.id === id) || activeJob
  const [job, setJob] = useState<Job | null>(initialJob)
  const [helperLocation, setHelperLocation] = useState({ lat: 40.7520, lng: -73.9890 })
  const [eta, setEta] = useState(12)

  // Simulate helper movement and status updates
  useEffect(() => {
    if (!job || job.status === 'completed' || job.status === 'cancelled') return

    // Simulate finding a helper if pending
    if (job.status === 'pending') {
      const timer = setTimeout(() => {
        const helper = mockHelpers.find(h => h.availability === 'available')
        if (helper) {
          const updatedJob = { ...job, status: 'accepted' as JobStatus, helper }
          setJob(updatedJob)
          setActiveJob(updatedJob)
        }
      }, 3000)
      return () => clearTimeout(timer)
    }

    // Progress through statuses
    if (job.status === 'accepted') {
      const timer = setTimeout(() => {
        const updatedJob = { ...job, status: 'en_route' as JobStatus }
        setJob(updatedJob)
        setActiveJob(updatedJob)
      }, 2000)
      return () => clearTimeout(timer)
    }

    // Simulate movement when en_route
    if (job.status === 'en_route') {
      const interval = setInterval(() => {
        setHelperLocation(prev => ({
          lat: prev.lat - 0.0005,
          lng: prev.lng + 0.0003
        }))
        setEta(prev => Math.max(0, prev - 1))
      }, 3000)

      // Arrive after some time
      const arriveTimer = setTimeout(() => {
        const updatedJob = { ...job, status: 'arrived' as JobStatus }
        setJob(updatedJob)
        setActiveJob(updatedJob)
      }, 15000)

      return () => {
        clearInterval(interval)
        clearTimeout(arriveTimer)
      }
    }

    // Auto progress to in_progress
    if (job.status === 'arrived') {
      const timer = setTimeout(() => {
        const updatedJob = { ...job, status: 'in_progress' as JobStatus }
        setJob(updatedJob)
        setActiveJob(updatedJob)
      }, 5000)
      return () => clearTimeout(timer)
    }
  }, [job, setActiveJob])

  if (!job) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Job not found</p>
          <Button onClick={() => router.push('/')}>Go home</Button>
        </div>
      </div>
    )
  }

  const status = statusConfig[job.status]
  const initials = job.helper?.name.split(' ').map(n => n[0]).join('') || '?'

  const handleComplete = () => {
    const updatedJob = { ...job, status: 'completed' as JobStatus }
    setJob(updatedJob)
    updateJobStatus(job.id, 'completed')
    setActiveJob(null)
  }

  const handleCancel = () => {
    const updatedJob = { ...job, status: 'cancelled' as JobStatus }
    setJob(updatedJob)
    updateJobStatus(job.id, 'cancelled')
    setActiveJob(null)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="flex items-center justify-between px-4 py-4">
          <Button variant="ghost" size="icon" onClick={() => router.push('/')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg font-semibold text-foreground">Track Job</h1>
          <Button variant="ghost" size="icon" onClick={handleCancel}>
            <X className="w-5 h-5" />
          </Button>
        </div>
      </header>

      {/* Map Placeholder */}
      <div className="flex-1 bg-muted relative min-h-[300px]">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3">
              <Navigation className="w-8 h-8 text-primary" />
            </div>
            <p className="text-muted-foreground text-sm">Live map tracking</p>
            <p className="text-xs text-muted-foreground mt-1">
              {helperLocation.lat.toFixed(4)}, {helperLocation.lng.toFixed(4)}
            </p>
          </div>
        </div>
        
        {/* Helper marker simulation */}
        {job.helper && job.status === 'en_route' && (
          <div 
            className="absolute w-10 h-10 rounded-full bg-primary shadow-lg flex items-center justify-center text-primary-foreground font-bold text-sm transition-all duration-1000"
            style={{ 
              top: '40%', 
              left: `${50 + (eta / 12) * 10}%`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            {initials}
          </div>
        )}
        
        {/* Destination marker */}
        <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2">
          <div className="w-8 h-8 rounded-full bg-foreground shadow-lg flex items-center justify-center">
            <MapPin className="w-5 h-5 text-background" />
          </div>
        </div>
      </div>

      {/* Status Card */}
      <div className="bg-card border-t border-border rounded-t-3xl -mt-6 relative z-10">
        {/* Status indicator */}
        <div className="flex items-center gap-3 p-4 border-b border-border">
          <div className={`w-3 h-3 rounded-full ${status.color} animate-pulse`} />
          <div className="flex-1">
            <p className="font-semibold text-foreground">{status.label}</p>
            <p className="text-sm text-muted-foreground">{status.description}</p>
          </div>
          {job.status === 'en_route' && (
            <div className="text-right">
              <p className="text-2xl font-bold text-foreground">{eta}</p>
              <p className="text-xs text-muted-foreground">min away</p>
            </div>
          )}
        </div>

        {/* Helper info */}
        {job.helper && (
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-4">
              <Avatar className="w-14 h-14">
                <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{job.helper.name}</h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Star className="w-4 h-4 fill-warning text-warning" />
                  <span>{job.helper.rating}</span>
                  <span>({job.helper.reviewCount} reviews)</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" className="rounded-full bg-transparent">
                  <MessageCircle className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full bg-transparent">
                  <Phone className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Job details */}
        <div className="p-4 space-y-3">
          <h3 className="font-semibold text-foreground">{job.title}</h3>
          
          <div className="flex items-start gap-3 text-sm">
            <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <span className="text-muted-foreground">{job.address}</span>
          </div>
          
          <div className="flex items-center gap-3 text-sm">
            <Clock className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <span className="text-muted-foreground">{job.scheduledTime}</span>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-border">
            <span className="text-muted-foreground">Estimated total</span>
            <span className="text-xl font-bold text-foreground">${job.estimatedPrice}</span>
          </div>
        </div>

        {/* Actions */}
        {job.status === 'in_progress' && (
          <div className="p-4 border-t border-border">
            <Button onClick={handleComplete} className="w-full h-12">
              <CheckCircle className="w-5 h-5 mr-2" />
              Mark as Complete
            </Button>
          </div>
        )}

        {job.status === 'completed' && (
          <div className="p-4 border-t border-border">
            <div className="bg-success/10 rounded-xl p-4 text-center mb-4">
              <CheckCircle className="w-12 h-12 text-success mx-auto mb-2" />
              <p className="font-semibold text-foreground">Task Completed!</p>
              <p className="text-sm text-muted-foreground">Thank you for using SnapTask</p>
            </div>
            <Button onClick={() => router.push('/')} className="w-full h-12">
              Back to Home
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
