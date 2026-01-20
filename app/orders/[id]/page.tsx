'use client'

import { use } from 'react'
import { useRouter } from 'next/navigation'
import { useApp } from '@/lib/app-context'
import { BottomNavigation } from '@/components/bottom-navigation'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  Calendar, 
  CheckCircle,
  Star,
  MessageCircle,
  RotateCcw,
  Receipt
} from 'lucide-react'

export default function OrderDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const { jobs } = useApp()
  
  const job = jobs.find(j => j.id === id)
  
  if (!job) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Order not found</p>
          <Button onClick={() => router.push('/orders')}>View all orders</Button>
        </div>
      </div>
    )
  }

  const initials = job.helper?.name.split(' ').map(n => n[0]).join('') || '?'
  const isCompleted = job.status === 'completed'
  const isCancelled = job.status === 'cancelled'

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="flex items-center gap-4 px-4 py-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-lg font-semibold text-foreground">Order Details</h1>
            <p className="text-sm text-muted-foreground">#{job.id}</p>
          </div>
        </div>
      </header>

      {/* Status Banner */}
      <div className={`mx-4 mt-4 p-4 rounded-xl ${
        isCompleted ? 'bg-success/10' : isCancelled ? 'bg-destructive/10' : 'bg-primary/10'
      }`}>
        <div className="flex items-center gap-3">
          <CheckCircle className={`w-8 h-8 ${
            isCompleted ? 'text-success' : isCancelled ? 'text-destructive' : 'text-primary'
          }`} />
          <div>
            <p className="font-semibold text-foreground">
              {isCompleted ? 'Task Completed' : isCancelled ? 'Task Cancelled' : 'Task ' + job.status}
            </p>
            <p className="text-sm text-muted-foreground">
              {new Date(job.createdAt).toLocaleDateString('en-US', { 
                weekday: 'long', 
                month: 'long', 
                day: 'numeric',
                year: 'numeric'
              })}
            </p>
          </div>
        </div>
      </div>

      {/* Job Info */}
      <div className="p-4">
        <div className="bg-card rounded-xl border border-border p-4 mb-4">
          <h2 className="font-semibold text-lg text-foreground mb-4">{job.title}</h2>
          
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-medium text-foreground">{job.address}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Date</p>
                <p className="font-medium text-foreground">
                  {new Date(job.scheduledDate).toLocaleDateString('en-US', { 
                    weekday: 'short', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Time</p>
                <p className="font-medium text-foreground">{job.scheduledTime}</p>
              </div>
            </div>
          </div>
          
          {job.description && (
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground mb-1">Description</p>
              <p className="text-foreground">{job.description}</p>
            </div>
          )}
        </div>

        {/* Helper Info */}
        {job.helper && (
          <div className="bg-card rounded-xl border border-border p-4 mb-4">
            <h3 className="font-medium text-muted-foreground mb-3">Your Helper</h3>
            <div className="flex items-center gap-4">
              <Avatar className="w-14 h-14">
                <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h4 className="font-semibold text-foreground">{job.helper.name}</h4>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Star className="w-4 h-4 fill-warning text-warning" />
                  <span>{job.helper.rating}</span>
                  <span>({job.helper.reviewCount} reviews)</span>
                </div>
              </div>
              <Button variant="outline" size="sm">
                <MessageCircle className="w-4 h-4 mr-2" />
                Contact
              </Button>
            </div>
          </div>
        )}

        {/* Payment Summary */}
        <div className="bg-card rounded-xl border border-border p-4 mb-4">
          <h3 className="font-medium text-muted-foreground mb-3 flex items-center gap-2">
            <Receipt className="w-5 h-5" />
            Payment Summary
          </h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Service fee</span>
              <span className="text-foreground">${(job.estimatedPrice * 0.85).toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Platform fee</span>
              <span className="text-foreground">${(job.estimatedPrice * 0.15).toFixed(2)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-border">
              <span className="font-semibold text-foreground">Total</span>
              <span className="font-semibold text-foreground">${job.estimatedPrice}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        {isCompleted && (
          <div className="space-y-3">
            <Button className="w-full bg-transparent" variant="outline">
              <Star className="w-5 h-5 mr-2" />
              Rate & Review
            </Button>
            <Button className="w-full">
              <RotateCcw className="w-5 h-5 mr-2" />
              Book Again
            </Button>
          </div>
        )}
      </div>

      <BottomNavigation />
    </div>
  )
}
