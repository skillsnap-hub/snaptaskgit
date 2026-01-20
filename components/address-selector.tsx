'use client'

import { useState } from 'react'
import { useApp } from '@/lib/app-context'
import { MapPin, ChevronDown, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export function AddressSelector() {
  const { user, selectedAddress, setSelectedAddress } = useApp()
  const [open, setOpen] = useState(false)

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          className="flex items-center gap-2 h-auto py-1 px-2 -ml-2 max-w-[240px]"
        >
          <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
          <span className="truncate text-sm font-medium text-foreground">
            {selectedAddress?.label || 'Select address'}
          </span>
          <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-[280px]">
        {user.addresses.map((address) => (
          <DropdownMenuItem
            key={address.id}
            onClick={() => {
              setSelectedAddress(address)
              setOpen(false)
            }}
            className="flex items-start gap-3 p-3 cursor-pointer"
          >
            <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-medium">{address.label}</span>
                {selectedAddress?.id === address.id && (
                  <Check className="w-4 h-4 text-primary" />
                )}
              </div>
              <p className="text-sm text-muted-foreground truncate">
                {address.street}
              </p>
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
