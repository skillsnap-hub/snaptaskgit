'use client'

import Link from 'next/link'
import type { Helper } from '@/lib/types'
import { Star, Clock, Shield, CheckCircle } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'

type HelperCardProps = {
  helper: Helper
  compact?: boolean
}

export function HelperCard({ helper, compact = false }: HelperCardProps) {
  const initials = helper.name.split(' ').map(n => n[0]).join('')

  if (compact) {
    return (
      <Link
        href={`/helper/${helper.id}`}
        className="flex items-center gap-3 p-3 bg-card rounded-xl border border-border hover:border-primary/30 transition-all"
      >
        <Avatar className="w-12 h-12">
          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="font-semibold text-foreground truncate">{helper.name}</h4>
            {helper.verified && (
              <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
            )}
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-warning text-warning" />
              {helper.rating}
            </span>
            <span>({helper.reviewCount})</span>
          </div>
        </div>
        <div className="text-right">
          <div className="font-semibold text-foreground">${helper.hourlyRate}/hr</div>
          <div className="text-xs text-muted-foreground">{helper.responseTime}</div>
        </div>
      </Link>
    )
  }

  return (
    <Link
      href={`/helper/${helper.id}`}
      className="block p-4 bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-md transition-all"
    >
      <div className="flex items-start gap-4">
        <Avatar className="w-16 h-16">
          <AvatarFallback className="bg-primary/10 text-primary font-semibold text-lg">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-semibold text-foreground text-lg">{helper.name}</h4>
            {helper.verified && (
              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
            )}
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground mb-2">
            <span className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-warning text-warning" />
              <span className="font-medium text-foreground">{helper.rating}</span>
              <span>({helper.reviewCount})</span>
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {helper.responseTime}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {helper.skills.slice(0, 3).map((skill) => (
              <Badge key={skill} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
            {helper.skills.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{helper.skills.length - 3}
              </Badge>
            )}
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {helper.backgroundChecked && (
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Shield className="w-3.5 h-3.5 text-success" />
                  Background checked
                </span>
              )}
            </div>
            <div className="font-semibold text-primary">${helper.hourlyRate}/hr</div>
          </div>
        </div>
      </div>
    </Link>
  )
}
