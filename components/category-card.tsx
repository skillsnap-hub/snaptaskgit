'use client'

import React from "react"

import Link from 'next/link'
import type { ServiceCategory } from '@/lib/types'
import { 
  Home, 
  Truck, 
  TreePine, 
  PawPrint, 
  ShoppingBag, 
  Sparkles 
} from 'lucide-react'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  home: Home,
  truck: Truck,
  tree: TreePine,
  paw: PawPrint,
  'shopping-bag': ShoppingBag,
  sparkles: Sparkles,
}

type CategoryCardProps = {
  category: ServiceCategory
}

export function CategoryCard({ category }: CategoryCardProps) {
  const Icon = iconMap[category.icon] || Home

  return (
    <Link
      href={`/book/${category.id}`}
      className="flex flex-col items-center p-4 bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-md transition-all group"
    >
      <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
        <Icon className="w-7 h-7 text-primary" />
      </div>
      <h3 className="font-semibold text-foreground text-center text-sm leading-tight">
        {category.name}
      </h3>
      <p className="text-xs text-muted-foreground text-center mt-1 line-clamp-1">
        {category.description}
      </p>
    </Link>
  )
}
