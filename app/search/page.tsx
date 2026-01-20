'use client'

import { useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { serviceCategories, mockHelpers } from '@/lib/mock-data'
import { BottomNavigation } from '@/components/bottom-navigation'
import { HelperCard } from '@/components/helper-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Search, SlidersHorizontal, X, Star, Clock, DollarSign } from 'lucide-react'

function SearchContent() {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get('q') || ''
  
  const [query, setQuery] = useState(initialQuery)
  const [activeFilter, setActiveFilter] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState<'rating' | 'price' | 'response'>('rating')

  const allServices = serviceCategories.flatMap(c => c.subcategories)
  
  const filteredServices = query 
    ? allServices.filter(s => s.toLowerCase().includes(query.toLowerCase()))
    : allServices

  const filteredHelpers = mockHelpers.filter(helper => {
    if (!query) return true
    return helper.skills.some(skill => 
      skill.toLowerCase().includes(query.toLowerCase())
    ) || helper.name.toLowerCase().includes(query.toLowerCase())
  })

  const sortedHelpers = [...filteredHelpers].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating
    if (sortBy === 'price') return a.hourlyRate - b.hourlyRate
    return 0 // response time would need parsing
  })

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Search Header */}
      <header className="sticky top-0 z-40 bg-background border-b border-border p-4">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search services or helpers..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10 pr-10 h-12 bg-card border-border rounded-xl text-base"
          />
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
          )}
        </div>
        
        {/* Filter chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4">
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-shrink-0 gap-2 bg-transparent"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </Button>
          
          <div className="h-6 w-px bg-border" />
          
          <button
            onClick={() => setSortBy('rating')}
            className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              sortBy === 'rating' 
                ? 'bg-primary text-primary-foreground' 
                : 'bg-secondary text-secondary-foreground'
            }`}
          >
            <Star className="w-3.5 h-3.5" />
            Top rated
          </button>
          <button
            onClick={() => setSortBy('price')}
            className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              sortBy === 'price' 
                ? 'bg-primary text-primary-foreground' 
                : 'bg-secondary text-secondary-foreground'
            }`}
          >
            <DollarSign className="w-3.5 h-3.5" />
            Lowest price
          </button>
          <button
            onClick={() => setSortBy('response')}
            className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              sortBy === 'response' 
                ? 'bg-primary text-primary-foreground' 
                : 'bg-secondary text-secondary-foreground'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            Fastest
          </button>
        </div>
      </header>

      <div className="p-4">
        {/* Quick service suggestions */}
        {!query && (
          <section className="mb-6">
            <h2 className="text-lg font-semibold text-foreground mb-3">Popular services</h2>
            <div className="flex flex-wrap gap-2">
              {['TV Mounting', 'Furniture Assembly', 'Dog Walking', 'House Cleaning', 'Moving Help', 'Lawn Care'].map((service) => (
                <button
                  key={service}
                  onClick={() => setQuery(service)}
                  className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {service}
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Service matches */}
        {query && filteredServices.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-medium text-muted-foreground mb-3">
              Services matching "{query}"
            </h2>
            <div className="flex flex-wrap gap-2">
              {filteredServices.slice(0, 6).map((service) => (
                <Badge 
                  key={service} 
                  variant="secondary" 
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                  onClick={() => setQuery(service)}
                >
                  {service}
                </Badge>
              ))}
            </div>
          </section>
        )}

        {/* Helper results */}
        <section>
          <h2 className="text-lg font-semibold text-foreground mb-3">
            {query ? `Helpers for "${query}"` : 'All helpers'}
            <span className="text-sm font-normal text-muted-foreground ml-2">
              ({sortedHelpers.length} available)
            </span>
          </h2>
          
          {sortedHelpers.length > 0 ? (
            <div className="space-y-3">
              {sortedHelpers.map((helper) => (
                <HelperCard key={helper.id} helper={helper} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No helpers found for "{query}"</p>
              <Button 
                variant="link" 
                onClick={() => setQuery('')}
                className="mt-2"
              >
                Clear search
              </Button>
            </div>
          )}
        </section>
      </div>

      <BottomNavigation />
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={<SearchPageSkeleton />}>
      <SearchContent />
    </Suspense>
  )
}

function SearchPageSkeleton() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-background border-b border-border p-4">
        <div className="h-12 bg-muted rounded-xl animate-pulse" />
      </header>
      <div className="p-4 space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-32 bg-muted rounded-xl animate-pulse" />
        ))}
      </div>
      <BottomNavigation />
    </div>
  )
}

function Loading() {
  return null
}

export { Loading }
