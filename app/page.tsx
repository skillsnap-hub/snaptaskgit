'use client'

import { useApp } from '@/lib/app-context'
import { serviceCategories, mockHelpers } from '@/lib/mock-data'
import { BottomNavigation } from '@/components/bottom-navigation'
import { AddressSelector } from '@/components/address-selector'
import { SearchBar } from '@/components/search-bar'
import { CategoryCard } from '@/components/category-card'
import { ActiveJobBanner } from '@/components/active-job-banner'
import { HelperCard } from '@/components/helper-card'
import { Bell } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import Loading from './loading'

export default function HomePage() {
  const { user } = useApp()
  const availableHelpers = mockHelpers.filter(h => h.availability === 'available')

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="flex items-center justify-between px-4 py-3">
          <div>
            <p className="text-sm text-muted-foreground">Good afternoon,</p>
            <h1 className="text-xl font-bold text-foreground">{user.name.split(' ')[0]}</h1>
          </div>
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
          </Button>
        </div>
        <div className="px-4 pb-3">
          <AddressSelector />
        </div>
      </header>

      {/* Active Job Banner */}
      <div className="pt-4">
        <ActiveJobBanner />
      </div>

      {/* Search */}
      <div className="px-4 py-4">
        <SearchBar />
      </div>

      {/* Service Categories */}
      <section className="px-4 mb-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">What do you need?</h2>
        <div className="grid grid-cols-3 gap-3">
          {serviceCategories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* Popular Services Quick Access */}
      <section className="px-4 mb-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Popular tasks</h2>
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {['TV Mounting', 'Furniture Assembly', 'Dog Walking', 'Lawn Mowing', 'Grocery Pickup', 'Moving Help'].map((task) => (
            <button
              key={task}
              className="flex-shrink-0 px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              {task}
            </button>
          ))}
        </div>
      </section>

      {/* Top Rated Helpers */}
      <section className="px-4 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Top helpers nearby</h2>
          <Button variant="ghost" size="sm" className="text-primary">
            See all
          </Button>
        </div>
        <div className="space-y-3">
          {availableHelpers.slice(0, 3).map((helper) => (
            <HelperCard key={helper.id} helper={helper} compact />
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="px-4 mb-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">How SnapTask works</h2>
        <div className="bg-card rounded-xl border border-border p-4 space-y-4">
          <Step number={1} title="Describe your task" description="Tell us what you need help with" />
          <Step number={2} title="Get matched" description="We connect you with vetted helpers" />
          <Step number={3} title="Track in real-time" description="Follow your helper on the map" />
          <Step number={4} title="Pay securely" description="Cashless payment when task is done" />
        </div>
      </section>

      <BottomNavigation />
    </div>
  )
}

function Step({ number, title, description }: { number: number; title: string; description: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
        <span className="text-sm font-bold text-primary">{number}</span>
      </div>
      <div>
        <h3 className="font-medium text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  )
}

export function Loading() {
  return null
}
