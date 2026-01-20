'use client'

import { use } from 'react'
import { useRouter } from 'next/navigation'
import { mockHelpers, mockReviews } from '@/lib/mock-data'
import { BottomNavigation } from '@/components/bottom-navigation'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { 
  ArrowLeft, 
  Star, 
  Clock, 
  MapPin, 
  Shield, 
  CheckCircle,
  MessageCircle,
  Calendar,
  Briefcase
} from 'lucide-react'

export default function HelperProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  
  const helper = mockHelpers.find(h => h.id === id)
  const reviews = mockReviews.filter(r => r.helperId === id)
  
  if (!helper) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Helper not found</p>
      </div>
    )
  }

  const initials = helper.name.split(' ').map(n => n[0]).join('')

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="flex items-center gap-4 px-4 py-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg font-semibold text-foreground">Helper Profile</h1>
        </div>
      </header>

      {/* Profile Header */}
      <div className="px-4 py-6 bg-card border-b border-border">
        <div className="flex items-start gap-4">
          <Avatar className="w-20 h-20">
            <AvatarFallback className="bg-primary/10 text-primary font-semibold text-2xl">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-xl font-bold text-foreground">{helper.name}</h2>
              {helper.verified && (
                <CheckCircle className="w-5 h-5 text-primary" />
              )}
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground mb-2">
              <span className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-warning text-warning" />
                <span className="font-semibold text-foreground">{helper.rating}</span>
                <span>({helper.reviewCount} reviews)</span>
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              {helper.location}
            </div>
          </div>
        </div>
        
        <p className="mt-4 text-muted-foreground leading-relaxed">{helper.bio}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 p-4 border-b border-border">
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">{helper.completedJobs}</div>
          <div className="text-xs text-muted-foreground">Jobs completed</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">${helper.hourlyRate}</div>
          <div className="text-xs text-muted-foreground">Per hour</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">{helper.responseTime}</div>
          <div className="text-xs text-muted-foreground">Response time</div>
        </div>
      </div>

      {/* Trust & Safety */}
      <section className="p-4 border-b border-border">
        <h3 className="font-semibold text-foreground mb-3">Trust & Safety</h3>
        <div className="space-y-3">
          {helper.backgroundChecked && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="font-medium text-foreground">Background checked</p>
                <p className="text-sm text-muted-foreground">Identity and criminal record verified</p>
              </div>
            </div>
          )}
          {helper.insuranceVerified && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="font-medium text-foreground">Insurance verified</p>
                <p className="text-sm text-muted-foreground">Covered for property damage</p>
              </div>
            </div>
          )}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-medium text-foreground">Professional</p>
              <p className="text-sm text-muted-foreground">{helper.completedJobs}+ jobs on SnapTask</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="p-4 border-b border-border">
        <h3 className="font-semibold text-foreground mb-3">Skills & Services</h3>
        <div className="flex flex-wrap gap-2">
          {helper.skills.map((skill) => (
            <Badge key={skill} variant="secondary" className="text-sm py-1.5 px-3">
              {skill}
            </Badge>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground">Reviews</h3>
          <span className="text-sm text-muted-foreground">{helper.reviewCount} total</span>
        </div>
        
        {reviews.length > 0 ? (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div key={review.id} className="p-4 bg-card rounded-xl border border-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-foreground">{review.customerName}</span>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < review.rating ? 'fill-warning text-warning' : 'text-muted'}`} 
                      />
                    ))}
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mb-2">{review.comment}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Badge variant="secondary" className="text-xs">{review.jobCategory}</Badge>
                  <span>{new Date(review.date).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground py-8">No reviews yet</p>
        )}
      </section>

      {/* Fixed Bottom Actions */}
      <div className="fixed bottom-16 left-0 right-0 p-4 bg-background border-t border-border">
        <div className="flex gap-3">
          <Button variant="outline" size="lg" className="flex-1 bg-transparent">
            <MessageCircle className="w-5 h-5 mr-2" />
            Message
          </Button>
          <Button size="lg" className="flex-1">
            <Calendar className="w-5 h-5 mr-2" />
            Book Now
          </Button>
        </div>
      </div>

      <BottomNavigation />
    </div>
  )
}
