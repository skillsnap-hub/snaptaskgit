'use client'

import Link from 'next/link'
import { useApp } from '@/lib/app-context'
import { MapPin, Clock, ChevronRight } from 'lucide-react'

const statusLabels: Record<string, string> = {
  pending: 'Finding a helper...',
  accepted: 'Helper assigned',
  en_route: 'Helper on the way',
  arrived: 'Helper has arrived',
  in_progress: 'Task in progress',
}

export function ActiveJobBanner() {
  const { activeJob } = useApp()

  if (!activeJob || activeJob.status === 'completed' || activeJob.status === 'cancelled') {
    return null
  }

  return (
    <Link
      href={`/track/${activeJob.id}`}
      className="block mx-4 mb-4 p-4 bg-primary text-primary-foreground rounded-xl shadow-lg"
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-foreground opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-foreground" />
            </span>
            <span className="text-sm font-medium opacity-90">
              {statusLabels[activeJob.status]}
            </span>
          </div>
          <h3 className="font-semibold text-lg">{activeJob.title}</h3>
          <div className="flex items-center gap-4 mt-2 text-sm opacity-90">
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {activeJob.scheduledTime}
            </span>
            {activeJob.helper && (
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {activeJob.helper.location}
              </span>
            )}
          </div>
        </div>
        <ChevronRight className="w-6 h-6 opacity-80" />
      </div>
    </Link>
  )
}
