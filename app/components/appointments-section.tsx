"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, User, Plus, Video, MapPin } from "lucide-react"
import AppointmentBookingPage from "./appointment-booking-page"

export default function AppointmentsSection() {
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      pharmacist: "Dr. Sarah Johnson",
      date: "2024-01-15",
      time: "10:00 AM",
      type: "Medication Review",
      status: "Confirmed",
      mode: "In-person",
      duration: "30 minutes",
      price: 75,
      notes: "Annual medication review and consultation",
    },
    {
      id: 2,
      pharmacist: "Dr. Michael Chen",
      date: "2024-01-18",
      time: "2:30 PM",
      type: "Consultation",
      status: "Pending",
      mode: "Video Call",
      duration: "60 minutes",
      price: 100,
      notes: "Follow-up on new prescription",
    },
    {
      id: 3,
      pharmacist: "Dr. Emily Davis",
      date: "2024-01-12",
      time: "9:00 AM",
      type: "Vaccination",
      status: "Completed",
      mode: "In-person",
      duration: "15 minutes",
      price: 25,
      notes: "Annual flu vaccination",
    },
    {
      id: 4,
      pharmacist: "Dr. Nourhan Hasan",
      date: "2024-01-12",
      time: "9:00 AM",
      type: "Vaccination",
      status: "Completed",
      mode: "In-person",
      duration: "15 minutes",
      price: 25,
      notes: "Annual flu vaccination",
    },
    {
      id: 5,
      pharmacist: "Dr. Marah",
      date: "2024-01-12",
      time: "9:00 AM",
      type: "Vaccination",
      status: "Completed",
      mode: "In-person",
      duration: "15 minutes",
      price: 25,
      notes: "Annual flu vaccination",
    },
  ])

  const pharmacists = [
    { id: 1, name: "Dr. Sarah Johnson", specialty: "Clinical Pharmacy" },
    { id: 2, name: "Dr. Michael Chen", specialty: "Medication Therapy Management" },
    { id: 3, name: "Dr. Emily Davis", specialty: "Immunizations" },
    { id: 4, name: "Dr. Robert Wilson", specialty: "Diabetes Care" },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Confirmed":
        return "default"
      case "Pending":
        return "secondary"
      case "Completed":
        return "outline"
      case "Cancelled":
        return "destructive"
      default:
        return "secondary"
    }
  }

const [showBooking, setShowBooking] = useState(false);

  // ...existing code...

  if (showBooking) {
    return (
      <AppointmentBookingPage onBack={() => setShowBooking(false)} />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Appointments</h2>
          <p className="text-gray-600">Manage your pharmacist consultations</p>
        </div>
        <Button onClick={() => setShowBooking(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Book Appointment
        </Button>
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {appointments.map((appointment) => (
          <Card key={appointment.id}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{appointment.pharmacist}</h3>
                    <p className="text-gray-600">{appointment.type}</p>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {appointment.date}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {appointment.time}
                      </div>
                      <div className="flex items-center">
                        {appointment.mode === "Video Call" ? (
                          <Video className="w-4 h-4 mr-1" />
                        ) : (
                          <MapPin className="w-4 h-4 mr-1" />
                        )}
                        {appointment.mode}
                      </div>
                    </div>
                    <p className="text-sm text-gray-500">
                      {appointment.duration} • ${appointment.price}
                    </p>
                    {appointment.notes && <p className="text-sm text-gray-600 mt-2">{appointment.notes}</p>}
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge variant={getStatusColor(appointment.status)}>{appointment.status}</Badge>
                  <div className="flex space-x-2">
                    {appointment.status === "Confirmed" && appointment.mode === "Video Call" && (
                      <Button size="sm">Join Call</Button>
                    )}
                    {appointment.status !== "Completed" && (
                      <>
                        <Button variant="outline" size="sm">
                          Reschedule
                        </Button>
                        <Button variant="outline" size="sm">
                          Cancel
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Available Pharmacists */}
      <Card>
        <CardHeader>
          <CardTitle>Our Pharmacists</CardTitle>
          <CardDescription>Meet our team of qualified pharmacists</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pharmacists.map((pharmacist) => (
              <div key={pharmacist.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium">{pharmacist.name}</p>
                    <p className="text-sm text-gray-500">{pharmacist.specialty}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Book
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
