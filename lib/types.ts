export type ServiceCategory = {
  id: string
  name: string
  icon: string
  description: string
  subcategories: string[]
}

export type Helper = {
  id: string
  name: string
  avatar: string
  rating: number
  reviewCount: number
  completedJobs: number
  skills: string[]
  bio: string
  hourlyRate: number
  responseTime: string
  location: string
  verified: boolean
  backgroundChecked: boolean
  insuranceVerified: boolean
  availability: 'available' | 'busy' | 'offline'
  coordinates?: {
    lat: number
    lng: number
  }
}

export type JobStatus = 
  | 'pending'
  | 'accepted'
  | 'en_route'
  | 'arrived'
  | 'in_progress'
  | 'completed'
  | 'cancelled'

export type Job = {
  id: string
  title: string
  category: string
  subcategory: string
  description: string
  address: string
  scheduledDate: string
  scheduledTime: string
  estimatedDuration: string
  estimatedPrice: number
  status: JobStatus
  helper?: Helper
  customerId: string
  createdAt: string
  coordinates: {
    lat: number
    lng: number
  }
  helperCoordinates?: {
    lat: number
    lng: number
  }
  notes?: string
}

export type User = {
  id: string
  name: string
  email: string
  phone: string
  avatar?: string
  addresses: Address[]
  paymentMethods: PaymentMethod[]
}

export type Address = {
  id: string
  label: string
  street: string
  city: string
  state: string
  zip: string
  isDefault: boolean
}

export type PaymentMethod = {
  id: string
  type: 'card' | 'bank'
  last4: string
  brand?: string
  isDefault: boolean
}

export type Review = {
  id: string
  helperId: string
  customerId: string
  customerName: string
  rating: number
  comment: string
  date: string
  jobCategory: string
}
