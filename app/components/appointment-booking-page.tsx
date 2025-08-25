"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Clock, DollarSign, Calendar } from "lucide-react"

interface AppointmentBookingPageProps {
  onBack: () => void
}

export default function AppointmentBookingPage({ onBack }: AppointmentBookingPageProps) {
  const [selectedPharmacist, setSelectedPharmacist] = useState<number | null>(null)
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)

  interface Pharmacist {
    id: number
    name: string
    specialty: string
    hourlyRate: number
    rating: number
    experience: string
    image: string
    availableDates: string[]
    timeSlots: { [date: string]: string[] }
  }

  const pharmacists: Pharmacist[] = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialty: "Clinical Pharmacy",
      hourlyRate: 150,
      rating: 4.9,
      experience: "15 years",
      image: "/placeholder.svg?height=80&width=80",
      availableDates: ["2024-01-15", "2024-01-16", "2024-01-17", "2024-01-18"],
      timeSlots: {
        "2024-01-15": ["09:00", "10:00", "11:00", "14:00", "15:00"],
        "2024-01-16": ["09:00", "10:30", "13:00", "14:30"],
        "2024-01-17": ["08:30", "10:00", "11:30", "15:00"],
        "2024-01-18": ["09:30", "11:00", "13:30", "16:00"],
      },
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialty: "Medication Therapy Management",
      hourlyRate: 180,
      rating: 4.8,
      experience: "12 years",
      image: "/placeholder.svg?height=80&width=80",
      availableDates: ["2024-01-15", "2024-01-17", "2024-01-19", "2024-01-20"],
      timeSlots: {
        "2024-01-15": ["10:00", "11:30", "14:00", "16:00"],
        "2024-01-17": ["09:00", "10:30", "13:00", "15:30"],
        "2024-01-19": ["08:00", "09:30", "11:00", "14:30"],
        "2024-01-20": ["10:00", "12:00", "15:00", "16:30"],
      },
    },
    {
      id: 3,
      name: "Dr. Emily Davis",
      specialty: "Immunizations & Preventive Care",
      hourlyRate: 120,
      rating: 4.7,
      experience: "8 years",
      image: "/placeholder.svg?height=80&width=80",
      availableDates: ["2024-01-16", "2024-01-18", "2024-01-19", "2024-01-21"],
      timeSlots: {
        "2024-01-16": ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00"],
        "2024-01-18": ["08:30", "10:00", "11:30", "13:30", "15:00"],
        "2024-01-19": ["09:30", "11:00", "14:00", "15:30"],
        "2024-01-21": ["10:00", "11:30", "13:00", "16:00"],
      },
    },
  ]

  const selectedPharmacistData = pharmacists.find((p) => p.id === selectedPharmacist)
  const availableSlots =
    selectedPharmacistData && selectedDate ? selectedPharmacistData.timeSlots[selectedDate] || [] : []

  const calculatePrice = (duration: string) => {
    if (!selectedPharmacistData) return 0
    const hours = duration === "30 minutes" ? 0.5 : duration === "45 minutes" ? 0.75 : 1
    return selectedPharmacistData.hourlyRate * hours
  }

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-auto">
      <div className="container mx-auto px-6 py-8">
        <div className="flex items-center space-x-4 mb-6">
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Book New Appointment</h1>
            <p className="text-gray-600">Choose a pharmacist and available time slot</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Pharmacist Selection */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Select a Pharmacist</CardTitle>
                <CardDescription>Choose from our qualified pharmacists</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {pharmacists.map((pharmacist) => (
                  <div
                    key={pharmacist.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedPharmacist === pharmacist.id
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => {
                      setSelectedPharmacist(pharmacist.id)
                      setSelectedDate("")
                      setSelectedSlot(null)
                    }}
                  >
                    <div className="flex items-center space-x-4">
                      <img
                        src={pharmacist.image || "/placeholder.svg"}
                        alt={pharmacist.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{pharmacist.name}</h3>
                        <p className="text-gray-600">{pharmacist.specialty}</p>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                          <div className="flex items-center">
                            <DollarSign className="w-4 h-4 mr-1" />${pharmacist.hourlyRate}/hour
                          </div>
                          <div>⭐ {pharmacist.rating}</div>
                          <div>{pharmacist.experience} experience</div>
                        </div>
                      </div>
                      {selectedPharmacist === pharmacist.id && <Badge variant="default">Selected</Badge>}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Date and Time Selection */}
            {selectedPharmacistData && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Select Date & Time</CardTitle>
                  <CardDescription>Choose from available slots</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="date">Available Dates</Label>
                    <Select
                      value={selectedDate}
                      onValueChange={(value) => {
                        setSelectedDate(value)
                        setSelectedSlot(null)
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a date" />
                      </SelectTrigger>
                      <SelectContent>
                        {selectedPharmacistData.availableDates.map((date) => (
                          <SelectItem key={date} value={date}>
                            {new Date(date).toLocaleDateString("en-US", {
                              weekday: "long",
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {selectedDate && (
                    <div>
                      <Label>Available Time Slots</Label>
                      <div className="grid grid-cols-3 gap-2 mt-2">
                        {availableSlots.map((slot) => (
                          <Button
                            key={slot}
                            variant={selectedSlot === slot ? "default" : "outline"}
                            size="sm"
                            onClick={() => setSelectedSlot(slot)}
                          >
                            {slot}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Booking Summary */}
          <div>
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle>Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedPharmacistData ? (
                  <>
                    <div className="flex items-center space-x-3">
                      <img
                        src={selectedPharmacistData.image || "/placeholder.svg"}
                        alt={selectedPharmacistData.name}
                        className="w-12 h-12 rounded-full"
                      />
                      <div>
                        <p className="font-medium">{selectedPharmacistData.name}</p>
                        <p className="text-sm text-gray-500">{selectedPharmacistData.specialty}</p>
                      </div>
                    </div>

                    {selectedDate && (
                      <div className="flex items-center text-sm">
                        <Calendar className="w-4 h-4 mr-2" />
                        {new Date(selectedDate).toLocaleDateString()}
                      </div>
                    )}

                    {selectedSlot && (
                      <div className="flex items-center text-sm">
                        <Clock className="w-4 h-4 mr-2" />
                        {selectedSlot}
                      </div>
                    )}

                    <div className="border-t pt-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>30 minutes session</span>
                          <span>${calculatePrice("30 minutes")}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>45 minutes session</span>
                          <span>${calculatePrice("45 minutes")}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>60 minutes session</span>
                          <span>${calculatePrice("60 minutes")}</span>
                        </div>
                      </div>
                    </div>

                    {selectedDate && selectedSlot && (
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button className="w-full">Continue Booking</Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                          <DialogHeader>
                            <DialogTitle>Complete Your Booking</DialogTitle>
                            <DialogDescription>
                              Finalize your appointment with {selectedPharmacistData.name}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                              <Label htmlFor="appointment-type">Appointment Type</Label>
                              <Select>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select appointment type" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="consultation">General Consultation</SelectItem>
                                  <SelectItem value="medication-review">Medication Review</SelectItem>
                                  <SelectItem value="vaccination">Vaccination</SelectItem>
                                  <SelectItem value="diabetes-care">Diabetes Care</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="duration">Session Duration</Label>
                              <Select>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select duration" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="30">30 minutes - ${calculatePrice("30 minutes")}</SelectItem>
                                  <SelectItem value="45">45 minutes - ${calculatePrice("45 minutes")}</SelectItem>
                                  <SelectItem value="60">60 minutes - ${calculatePrice("60 minutes")}</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="mode">Appointment Mode</Label>
                              <Select>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select mode" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="in-person">In-person</SelectItem>
                                  <SelectItem value="video-call">Video Call</SelectItem>
                                  <SelectItem value="phone-call">Phone Call</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="notes">Notes (Optional)</Label>
                              <Textarea
                                id="notes"
                                placeholder="Any specific concerns or questions..."
                                className="resize-none"
                              />
                            </div>
                          </div>
                          <div className="flex justify-end space-x-2">
                            <Button variant="outline">Cancel</Button>
                            <Button onClick={onBack}>Confirm Booking</Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    )}
                  </>
                ) : (
                  <p className="text-gray-500 text-center py-8">Select a pharmacist to continue</p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
