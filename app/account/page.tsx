'use client'

import { useApp } from '@/lib/app-context'
import { BottomNavigation } from '@/components/bottom-navigation'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { 
  User, 
  MapPin, 
  CreditCard, 
  Bell, 
  Shield, 
  HelpCircle, 
  FileText,
  LogOut,
  ChevronRight,
  Phone,
  Mail,
  Edit
} from 'lucide-react'

const menuItems = [
  { icon: User, label: 'Personal Information', href: '/account/profile' },
  { icon: MapPin, label: 'Saved Addresses', href: '/account/addresses' },
  { icon: CreditCard, label: 'Payment Methods', href: '/account/payments' },
  { icon: Bell, label: 'Notifications', href: '/account/notifications' },
  { icon: Shield, label: 'Security', href: '/account/security' },
]

const supportItems = [
  { icon: HelpCircle, label: 'Help Center', href: '/help' },
  { icon: FileText, label: 'Terms of Service', href: '/terms' },
  { icon: Shield, label: 'Privacy Policy', href: '/privacy' },
]

export default function AccountPage() {
  const { user, logout, jobs } = useApp()
  
  const initials = user.name.split(' ').map(n => n[0]).join('')
  const completedJobs = jobs.filter(j => j.status === 'completed').length
  const totalSpent = jobs.filter(j => j.status === 'completed').reduce((sum, j) => sum + j.estimatedPrice, 0)

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Profile Header */}
      <div className="bg-card border-b border-border">
        <div className="px-4 py-6">
          <div className="flex items-center gap-4">
            <Avatar className="w-20 h-20">
              <AvatarFallback className="bg-primary text-primary-foreground font-bold text-2xl">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h1 className="text-xl font-bold text-foreground">{user.name}</h1>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                <Mail className="w-4 h-4" />
                {user.email}
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                <Phone className="w-4 h-4" />
                {user.phone}
              </div>
            </div>
            <Button variant="ghost" size="icon">
              <Edit className="w-5 h-5" />
            </Button>
          </div>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 px-4 pb-6">
          <div className="bg-primary/5 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-foreground">{completedJobs}</div>
            <div className="text-sm text-muted-foreground">Tasks completed</div>
          </div>
          <div className="bg-primary/5 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-foreground">${totalSpent}</div>
            <div className="text-sm text-muted-foreground">Total spent</div>
          </div>
        </div>
      </div>

      {/* Account Settings */}
      <section className="p-4">
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">
          Account Settings
        </h2>
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          {menuItems.map((item, index) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-4 px-4 py-4 hover:bg-muted/50 transition-colors ${
                index < menuItems.length - 1 ? 'border-b border-border' : ''
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <span className="flex-1 text-left font-medium text-foreground">{item.label}</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          ))}
        </div>
      </section>

      {/* Saved Addresses Preview */}
      <section className="px-4 mb-4">
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">
          Saved Addresses
        </h2>
        <div className="bg-card rounded-xl border border-border p-4 space-y-3">
          {user.addresses.map((address) => (
            <div key={address.id} className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary mt-0.5" />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground">{address.label}</span>
                  {address.isDefault && (
                    <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                      Default
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  {address.street}, {address.city}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Payment Methods Preview */}
      <section className="px-4 mb-4">
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">
          Payment Methods
        </h2>
        <div className="bg-card rounded-xl border border-border p-4 space-y-3">
          {user.paymentMethods.map((method) => (
            <div key={method.id} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground">
                    {method.brand} ****{method.last4}
                  </span>
                  {method.isDefault && (
                    <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                      Default
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Support */}
      <section className="p-4">
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">
          Support
        </h2>
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          {supportItems.map((item, index) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-4 px-4 py-4 hover:bg-muted/50 transition-colors ${
                index < supportItems.length - 1 ? 'border-b border-border' : ''
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                <item.icon className="w-5 h-5 text-muted-foreground" />
              </div>
              <span className="flex-1 text-left font-medium text-foreground">{item.label}</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          ))}
        </div>
      </section>

      {/* Logout */}
      <div className="px-4 pb-8">
        <Button 
          variant="outline" 
          className="w-full text-destructive hover:text-destructive hover:bg-destructive/10 bg-transparent"
          onClick={logout}
        >
          <LogOut className="w-5 h-5 mr-2" />
          Log Out
        </Button>
      </div>

      {/* App Version */}
      <div className="text-center pb-4">
        <p className="text-xs text-muted-foreground">SnapTask v1.0.0</p>
      </div>

      <BottomNavigation />
    </div>
  )
}
