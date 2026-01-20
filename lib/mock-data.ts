import type { ServiceCategory, Helper, Job, User, Review } from './types'

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'home-services',
    name: 'Home Services',
    icon: 'home',
    description: 'Repairs, installations, and improvements',
    subcategories: ['TV Mounting', 'Furniture Assembly', 'Handyman', 'Painting', 'Plumbing', 'Electrical']
  },
  {
    id: 'moving-delivery',
    name: 'Moving & Delivery',
    icon: 'truck',
    description: 'Moving help and item delivery',
    subcategories: ['Moving Boxes', 'Heavy Lifting', 'Furniture Moving', 'Delivery Pickup', 'Junk Removal']
  },
  {
    id: 'outdoor',
    name: 'Outdoor',
    icon: 'tree',
    description: 'Lawn care and outdoor maintenance',
    subcategories: ['Lawn Mowing', 'Leaf Removal', 'Snow Removal', 'Gardening', 'Pressure Washing']
  },
  {
    id: 'pet-care',
    name: 'Pet Care',
    icon: 'paw',
    description: 'Dog walking and pet sitting',
    subcategories: ['Dog Walking', 'Pet Sitting', 'Pet Grooming', 'Pet Transportation']
  },
  {
    id: 'errands',
    name: 'Errands',
    icon: 'shopping-bag',
    description: 'Grocery pickup and personal errands',
    subcategories: ['Grocery Pickup', 'Prescription Pickup', 'Dry Cleaning', 'Package Delivery', 'Wait in Line']
  },
  {
    id: 'cleaning',
    name: 'Cleaning',
    icon: 'sparkles',
    description: 'Home and office cleaning',
    subcategories: ['House Cleaning', 'Deep Cleaning', 'Move-out Cleaning', 'Office Cleaning', 'Window Cleaning']
  }
]

export const mockHelpers: Helper[] = [
  {
    id: 'h1',
    name: 'Marcus Johnson',
    avatar: '/helpers/marcus.jpg',
    rating: 4.9,
    reviewCount: 234,
    completedJobs: 312,
    skills: ['TV Mounting', 'Furniture Assembly', 'Handyman', 'Electrical'],
    bio: 'Professional handyman with 8+ years of experience. Specialized in TV installations and furniture assembly. I take pride in clean, efficient work.',
    hourlyRate: 45,
    responseTime: '< 30 min',
    location: 'Downtown',
    verified: true,
    backgroundChecked: true,
    insuranceVerified: true,
    availability: 'available',
    coordinates: { lat: 40.7128, lng: -74.006 }
  },
  {
    id: 'h2',
    name: 'Sarah Chen',
    avatar: '/helpers/sarah.jpg',
    rating: 4.8,
    reviewCount: 189,
    completedJobs: 245,
    skills: ['House Cleaning', 'Deep Cleaning', 'Move-out Cleaning', 'Organization'],
    bio: 'Detail-oriented cleaning professional. I use eco-friendly products and guarantee satisfaction on every job.',
    hourlyRate: 35,
    responseTime: '< 1 hour',
    location: 'Midtown',
    verified: true,
    backgroundChecked: true,
    insuranceVerified: true,
    availability: 'available',
    coordinates: { lat: 40.7549, lng: -73.984 }
  },
  {
    id: 'h3',
    name: 'David Rodriguez',
    avatar: '/helpers/david.jpg',
    rating: 4.95,
    reviewCount: 412,
    completedJobs: 523,
    skills: ['Moving Boxes', 'Heavy Lifting', 'Furniture Moving', 'Junk Removal'],
    bio: 'Strong and reliable. I have a truck and can handle any moving job. Careful with your belongings.',
    hourlyRate: 50,
    responseTime: '< 45 min',
    location: 'Brooklyn',
    verified: true,
    backgroundChecked: true,
    insuranceVerified: true,
    availability: 'busy',
    coordinates: { lat: 40.6782, lng: -73.9442 }
  },
  {
    id: 'h4',
    name: 'Emily Watson',
    avatar: '/helpers/emily.jpg',
    rating: 5.0,
    reviewCount: 156,
    completedJobs: 178,
    skills: ['Dog Walking', 'Pet Sitting', 'Pet Transportation'],
    bio: 'Certified pet care professional and animal lover. Your pets will be in safe, loving hands.',
    hourlyRate: 25,
    responseTime: '< 20 min',
    location: 'Upper East Side',
    verified: true,
    backgroundChecked: true,
    insuranceVerified: true,
    availability: 'available',
    coordinates: { lat: 40.7736, lng: -73.9566 }
  },
  {
    id: 'h5',
    name: 'James Park',
    avatar: '/helpers/james.jpg',
    rating: 4.7,
    reviewCount: 98,
    completedJobs: 134,
    skills: ['Lawn Mowing', 'Gardening', 'Leaf Removal', 'Snow Removal'],
    bio: 'Experienced landscaper offering quality outdoor services. I bring my own equipment.',
    hourlyRate: 40,
    responseTime: '< 1 hour',
    location: 'Queens',
    verified: true,
    backgroundChecked: true,
    insuranceVerified: false,
    availability: 'available',
    coordinates: { lat: 40.7282, lng: -73.7949 }
  },
  {
    id: 'h6',
    name: 'Lisa Thompson',
    avatar: '/helpers/lisa.jpg',
    rating: 4.85,
    reviewCount: 267,
    completedJobs: 298,
    skills: ['Grocery Pickup', 'Errands', 'Prescription Pickup', 'Personal Shopping'],
    bio: 'Fast and reliable errand runner. I can handle grocery shopping, pickups, and any personal tasks you need.',
    hourlyRate: 28,
    responseTime: '< 15 min',
    location: 'West Village',
    verified: true,
    backgroundChecked: true,
    insuranceVerified: true,
    availability: 'available',
    coordinates: { lat: 40.7358, lng: -74.0036 }
  }
]

export const mockReviews: Review[] = [
  {
    id: 'r1',
    helperId: 'h1',
    customerId: 'c1',
    customerName: 'John D.',
    rating: 5,
    comment: 'Marcus was fantastic! Mounted my 65" TV perfectly and cleaned up after. Very professional.',
    date: '2024-01-15',
    jobCategory: 'TV Mounting'
  },
  {
    id: 'r2',
    helperId: 'h1',
    customerId: 'c2',
    customerName: 'Amy S.',
    rating: 5,
    comment: 'Assembled my IKEA furniture in no time. Will definitely hire again!',
    date: '2024-01-12',
    jobCategory: 'Furniture Assembly'
  },
  {
    id: 'r3',
    helperId: 'h2',
    customerId: 'c3',
    customerName: 'Michael R.',
    rating: 4,
    comment: 'Great cleaning service. My apartment looks brand new.',
    date: '2024-01-14',
    jobCategory: 'Deep Cleaning'
  },
  {
    id: 'r4',
    helperId: 'h4',
    customerId: 'c4',
    customerName: 'Karen T.',
    rating: 5,
    comment: 'Emily is amazing with my dog! Max loves her walks. So grateful.',
    date: '2024-01-16',
    jobCategory: 'Dog Walking'
  }
]

export const mockUser: User = {
  id: 'u1',
  name: 'Jackson Thompson',
  email: 'alex@example.com',
  phone: '(555) 123-4567',
  avatar: '/user-avatar.jpg',
  addresses: [
    {
      id: 'a1',
      label: 'Home',
      street: '123 Main Street, Apt 4B',
      city: 'New York',
      state: 'NY',
      zip: '10001',
      isDefault: true
    },
    {
      id: 'a2',
      label: 'Work',
      street: '456 Business Ave, Floor 12',
      city: 'New York',
      state: 'NY',
      zip: '10016',
      isDefault: false
    }
  ],
  paymentMethods: [
    {
      id: 'pm1',
      type: 'card',
      last4: '4242',
      brand: 'Visa',
      isDefault: true
    },
    {
      id: 'pm2',
      type: 'card',
      last4: '1234',
      brand: 'Mastercard',
      isDefault: false
    }
  ]
}

export const mockJobs: Job[] = [
  {
    id: 'j1',
    title: 'TV Mounting',
    category: 'home-services',
    subcategory: 'TV Mounting',
    description: 'Mount 55" Samsung TV on living room wall. Need to hide cables.',
    address: '123 Main Street, Apt 4B, New York, NY 10001',
    scheduledDate: '2024-01-20',
    scheduledTime: '2:00 PM',
    estimatedDuration: '1-2 hours',
    estimatedPrice: 95,
    status: 'en_route',
    helper: mockHelpers[0],
    customerId: 'u1',
    createdAt: '2024-01-18T10:30:00Z',
    coordinates: { lat: 40.7484, lng: -73.9857 },
    helperCoordinates: { lat: 40.7520, lng: -73.9890 }
  },
  {
    id: 'j2',
    title: 'Dog Walking',
    category: 'pet-care',
    subcategory: 'Dog Walking',
    description: '30-minute walk for golden retriever. Usually walks in Central Park.',
    address: '789 Park Avenue, New York, NY 10021',
    scheduledDate: '2024-01-19',
    scheduledTime: '9:00 AM',
    estimatedDuration: '30 min',
    estimatedPrice: 25,
    status: 'completed',
    helper: mockHelpers[3],
    customerId: 'u1',
    createdAt: '2024-01-17T08:00:00Z',
    coordinates: { lat: 40.7736, lng: -73.9566 }
  },
  {
    id: 'j3',
    title: 'Grocery Pickup',
    category: 'errands',
    subcategory: 'Grocery Pickup',
    description: 'Pick up grocery order from Whole Foods on Columbus Circle.',
    address: '123 Main Street, Apt 4B, New York, NY 10001',
    scheduledDate: '2024-01-21',
    scheduledTime: '11:00 AM',
    estimatedDuration: '45 min',
    estimatedPrice: 35,
    status: 'pending',
    customerId: 'u1',
    createdAt: '2024-01-18T14:00:00Z',
    coordinates: { lat: 40.7484, lng: -73.9857 }
  }
]
