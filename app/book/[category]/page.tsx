'use client'

import { useState, use } from 'react'
import { useRouter } from 'next/navigation'
import { useApp } from '@/lib/app-context'
import { serviceCategories, mockHelpers } from '@/lib/mock-data'
import type { Job } from '@/lib/types'
import { BottomNavigation } from '@/components/bottom-navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  MapPin, 
  CreditCard, 
  Check,
  ChevronRight
} from 'lucide-react'

type BookingStep = 'service' | 'details' | 'schedule' | 'payment' | 'confirm'

export default function BookingPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: categoryId } = use(params)
  const router = useRouter()
  const { selectedAddress, addJob, setActiveJob } = useApp()
  
  const category = serviceCategories.find(c => c.id === categoryId)
  
  const [step, setStep] = useState<BookingStep>('service')
  const [selectedService, setSelectedService] = useState<string>('')
  const [description, setDescription] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('card-4242')
  
  if (!category) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Category not found</p>
      </div>
    )
  }

  const estimatedPrice = selectedService ? Math.floor(Math.random() * 50) + 40 : 0
  
  const handleBack = () => {
    if (step === 'service') router.back()
    else if (step === 'details') setStep('service')
    else if (step === 'schedule') setStep('details')
    else if (step === 'payment') setStep('schedule')
    else if (step === 'confirm') setStep('payment')
  }

  const handleNext = () => {
    if (step === 'service' && selectedService) setStep('details')
    else if (step === 'details' && description) setStep('schedule')
    else if (step === 'schedule' && date && time) setStep('payment')
    else if (step === 'payment') setStep('confirm')
  }

  const handleConfirm = () => {
    const newJob: Job = {
      id: `j${Date.now()}`,
      title: selectedService,
      category: categoryId,
      subcategory: selectedService,
      description,
      address: selectedAddress 
        ? `${selectedAddress.street}, ${selectedAddress.city}, ${selectedAddress.state} ${selectedAddress.zip}`
        : '123 Main Street, New York, NY 10001',
      scheduledDate: date,
      scheduledTime: time,
      estimatedDuration: '1-2 hours',
      estimatedPrice,
      status: 'pending',
      customerId: 'u1',
      createdAt: new Date().toISOString(),
      coordinates: { lat: 40.7484, lng: -73.9857 }
    }
    
    addJob(newJob)
    
    // Simulate helper acceptance after 2 seconds
    setTimeout(() => {
      const helper = mockHelpers.find(h => h.availability === 'available')
      if (helper) {
        const acceptedJob: Job = {
          ...newJob,
          status: 'accepted',
          helper,
          helperCoordinates: helper.coordinates
        }
        setActiveJob(acceptedJob)
      }
    }, 2000)
    
    router.push(`/track/${newJob.id}`)
  }

  const stepTitles: Record<BookingStep, string> = {
    service: 'Select service',
    details: 'Task details',
    schedule: 'Schedule',
    payment: 'Payment',
    confirm: 'Confirm booking'
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="flex items-center gap-4 px-4 py-4">
          <Button variant="ghost" size="icon" onClick={handleBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-lg font-semibold text-foreground">{category.name}</h1>
            <p className="text-sm text-muted-foreground">{stepTitles[step]}</p>
          </div>
        </div>
        {/* Progress bar */}
        <div className="flex gap-1 px-4 pb-3">
          {(['service', 'details', 'schedule', 'payment', 'confirm'] as BookingStep[]).map((s, i) => (
            <div 
              key={s} 
              className={`h-1 flex-1 rounded-full transition-colors ${
                i <= ['service', 'details', 'schedule', 'payment', 'confirm'].indexOf(step) 
                  ? 'bg-primary' 
                  : 'bg-muted'
              }`}
            />
          ))}
        </div>
      </header>

      <div className="p-4">
        {/* Service Selection */}
        {step === 'service' && (
          <div className="space-y-3">
            <p className="text-muted-foreground mb-4">What type of {category.name.toLowerCase()} do you need?</p>
            <RadioGroup value={selectedService} onValueChange={setSelectedService}>
              {category.subcategories.map((service) => (
                <label
                  key={service}
                  className={`flex items-center gap-4 p-4 bg-card rounded-xl border cursor-pointer transition-all ${
                    selectedService === service 
                      ? 'border-primary bg-primary/5' 
                      : 'border-border hover:border-primary/30'
                  }`}
                >
                  <RadioGroupItem value={service} id={service} />
                  <span className="font-medium text-foreground">{service}</span>
                </label>
              ))}
            </RadioGroup>
          </div>
        )}

        {/* Task Details */}
        {step === 'details' && (
          <div className="space-y-6">
            <div>
              <Label htmlFor="description" className="text-base font-medium">
                Describe your task
              </Label>
              <p className="text-sm text-muted-foreground mb-3">
                Include any specific requirements or details
              </p>
              <Textarea
                id="description"
                placeholder={`E.g., I need help with ${selectedService.toLowerCase()}...`}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="min-h-[150px] text-base"
              />
            </div>
            
            <div className="p-4 bg-card rounded-xl border border-border">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Service location</p>
                  <p className="text-sm text-muted-foreground">
                    {selectedAddress 
                      ? `${selectedAddress.street}, ${selectedAddress.city}`
                      : 'No address selected'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Schedule */}
        {step === 'schedule' && (
          <div className="space-y-6">
            <div>
              <Label htmlFor="date" className="text-base font-medium flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Select date
              </Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="mt-2 h-12 text-base"
              />
            </div>
            
            <div>
              <Label className="text-base font-medium flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                Select time
              </Label>
              <div className="grid grid-cols-3 gap-2 mt-3">
                {['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTime(t)}
                    className={`p-3 rounded-lg border text-sm font-medium transition-all ${
                      time === t 
                        ? 'border-primary bg-primary/10 text-primary' 
                        : 'border-border bg-card hover:border-primary/30'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Payment */}
        {step === 'payment' && (
          <div className="space-y-6">
            <div>
              <Label className="text-base font-medium flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-primary" />
                Payment method
              </Label>
              <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="mt-3 space-y-3">
                <label className={`flex items-center gap-4 p-4 bg-card rounded-xl border cursor-pointer transition-all ${
                  paymentMethod === 'card-4242' ? 'border-primary bg-primary/5' : 'border-border'
                }`}>
                  <RadioGroupItem value="card-4242" id="card-4242" />
                  <div className="flex-1">
                    <span className="font-medium">Visa ending in 4242</span>
                    <p className="text-sm text-muted-foreground">Default</p>
                  </div>
                </label>
                <label className={`flex items-center gap-4 p-4 bg-card rounded-xl border cursor-pointer transition-all ${
                  paymentMethod === 'card-1234' ? 'border-primary bg-primary/5' : 'border-border'
                }`}>
                  <RadioGroupItem value="card-1234" id="card-1234" />
                  <div className="flex-1">
                    <span className="font-medium">Mastercard ending in 1234</span>
                  </div>
                </label>
              </RadioGroup>
            </div>
            
            <Button variant="outline" className="w-full bg-transparent">
              Add new payment method
            </Button>
          </div>
        )}

        {/* Confirmation */}
        {step === 'confirm' && (
          <div className="space-y-4">
            <div className="bg-card rounded-xl border border-border p-4 space-y-4">
              <h3 className="font-semibold text-lg text-foreground">Booking summary</h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Service</span>
                  <span className="font-medium">{selectedService}</span>
                </div>
                <div className="flex items-start justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Details</span>
                  <span className="font-medium text-right max-w-[200px] truncate">{description}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Date</span>
                  <span className="font-medium">{new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Time</span>
                  <span className="font-medium">{time}</span>
                </div>
                <div className="flex items-start justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Location</span>
                  <span className="font-medium text-right max-w-[200px]">
                    {selectedAddress?.street}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-muted-foreground">Payment</span>
                  <span className="font-medium">Visa ****4242</span>
                </div>
              </div>
            </div>
            
            <div className="bg-primary/5 rounded-xl border border-primary/20 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-muted-foreground">Estimated total</span>
                <span className="text-2xl font-bold text-foreground">${estimatedPrice}</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Final price may vary based on task duration. You will only be charged after the task is completed.
              </p>
            </div>
            
            <div className="flex items-start gap-3 p-4 bg-card rounded-xl border border-border">
              <Check className="w-5 h-5 text-success mt-0.5" />
              <div>
                <p className="font-medium text-foreground">SnapTask Guarantee</p>
                <p className="text-sm text-muted-foreground">
                  All helpers are background-checked and insured. If you are not satisfied, we will make it right.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t border-border">
        {step === 'confirm' ? (
          <Button onClick={handleConfirm} className="w-full h-12 text-base font-semibold">
            Confirm booking - ${estimatedPrice}
          </Button>
        ) : (
          <Button 
            onClick={handleNext} 
            disabled={
              (step === 'service' && !selectedService) ||
              (step === 'details' && !description) ||
              (step === 'schedule' && (!date || !time))
            }
            className="w-full h-12 text-base font-semibold"
          >
            Continue
            <ChevronRight className="w-5 h-5 ml-1" />
          </Button>
        )}
      </div>

      <BottomNavigation />
    </div>
  )
}
