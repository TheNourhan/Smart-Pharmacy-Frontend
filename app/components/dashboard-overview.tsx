"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Calendar, Clock, Pill, FileText, AlertCircle, CheckCircle, MapPin, Video } from "lucide-react"
import ConfirmationDialog from "./confirmation-dialog"

interface DashboardOverviewProps {
  onNavigateToBooking: () => void
}

export default function DashboardOverview({ onNavigateToBooking }: DashboardOverviewProps) {
  const [medicationStatus, setMedicationStatus] = useState<{ [key: number]: boolean }>({
    1: true,
    2: false,
    3: false,
  })

  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean
    title: string
    description: string
    onConfirm: () => void
    variant?: "default" | "destructive"
  }>({
    open: false,
    title: "",
    description: "",
    onConfirm: () => {},
  })

  const showConfirmDialog = (
    title: string,
    description: string,
    onConfirm: () => void,
    variant: "default" | "destructive" = "default",
  ) => {
    setConfirmDialog({
      open: true,
      title,
      description,
      onConfirm,
      variant,
    })
  }

  const handleReschedule = () => {
    showConfirmDialog(
      "Reschedule Appointment",
      "Are you sure you want to reschedule this appointment? You will need to select a new time slot.",
      () => {
        console.log("Appointment rescheduled")
        setConfirmDialog((prev) => ({ ...prev, open: false }))
      },
    )
  }

  const handleCancel = () => {
    showConfirmDialog(
      "Cancel Appointment",
      "Are you sure you want to cancel this appointment? This action cannot be undone.",
      () => {
        console.log("Appointment cancelled")
        setConfirmDialog((prev) => ({ ...prev, open: false }))
      },
      "destructive",
    )
  }

  const upcomingAppointments = [
    {
      id: 1,
      pharmacist: "Dr. Sarah Johnson",
      date: "2024-01-15",
      time: "10:00 AM",
      type: "Medication Review",
      mode: "In-person",
      duration: "30 minutes",
      price: 75,
      location: "Pharmacy Main Branch",
      notes: "Annual medication review and consultation",
      status: "Confirmed",
    },
    {
      id: 2,
      pharmacist: "Dr. Michael Chen",
      date: "2024-01-18",
      time: "2:30 PM",
      type: "Consultation",
      mode: "Video Call",
      duration: "45 minutes",
      price: 90,
      location: "Online",
      notes: "Follow-up on new prescription",
      status: "Confirmed",
    },
  ]

  const recentPrescriptions = [
    {
      id: 1,
      name: "Hypertension Management",
      prescriber: "Dr. Smith",
      date: "2024-01-10",
      medicationCount: 2,
      status: "Active",
      description: "Blood pressure management medications",
    },
    {
      id: 2,
      name: "Diabetes Care Package",
      prescriber: "Dr. Johnson",
      date: "2024-01-08",
      medicationCount: 3,
      status: "Active",
      description: "Comprehensive diabetes management",
    },
  ]

  const medicationReminders = [
    {
      id: 1,
      medication: "Lisinopril 10mg",
      time: "8:00 AM",
      dosage: "1 tablet",
      taken: medicationStatus[1] || false,
    },
    {
      id: 2,
      medication: "Metformin 500mg",
      time: "12:00 PM",
      dosage: "1 tablet",
      taken: medicationStatus[2] || false,
    },
    {
      id: 3,
      medication: "Vitamin D 1000IU",
      time: "6:00 PM",
      dosage: "1 capsule",
      taken: medicationStatus[3] || false,
    },
  ]

  const toggleMedication = (id: number, medicationName: string, currentStatus: boolean) => {
    const action = currentStatus ? "mark as not taken" : "mark as taken"
    const description = currentStatus
      ? `Are you sure you want to mark "${medicationName}" as not taken?`
      : `Are you sure you want to mark "${medicationName}" as taken?`

    showConfirmDialog(`Medication Status`, description, () => {
      setMedicationStatus((prev) => ({
        ...prev,
        [id]: !prev[id],
      }))
      setConfirmDialog((prev) => ({ ...prev, open: false }))
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
        <p className="text-gray-600">Welcome back! Here's your health summary.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Prescriptions</CardTitle>
            <Pill className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">2 expiring soon</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Appointments</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">Next: Jan 15, 10:00 AM</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Medications Today</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">
              {Object.values(medicationStatus).filter(Boolean).length} of 3 taken
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Adherence Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92%</div>
            <p className="text-xs text-muted-foreground">Last 30 days</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Appointments */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Appointments</CardTitle>
            <CardDescription>Your scheduled pharmacist consultations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingAppointments.map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">{appointment.pharmacist}</p>
                    <p className="text-sm text-gray-500">{appointment.type}</p>
                    <p className="text-sm text-gray-500">
                      {appointment.date} at {appointment.time}
                    </p>
                  </div>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                      <DialogTitle>Appointment Details</DialogTitle>
                      <DialogDescription>
                        {appointment.type} with {appointment.pharmacist}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm font-medium text-gray-500">Date & Time</p>
                          <p className="text-sm">
                            {appointment.date} at {appointment.time}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-500">Duration</p>
                          <p className="text-sm">{appointment.duration}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-500">Mode</p>
                          <div className="flex items-center text-sm">
                            {appointment.mode === "Video Call" ? (
                              <Video className="w-4 h-4 mr-1" />
                            ) : (
                              <MapPin className="w-4 h-4 mr-1" />
                            )}
                            {appointment.mode}
                          </div>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-500">Price</p>
                          <p className="text-sm">${appointment.price}</p>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Location</p>
                        <p className="text-sm">{appointment.location}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Notes</p>
                        <p className="text-sm">{appointment.notes}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Status</p>
                        <Badge variant="default">{appointment.status}</Badge>
                      </div>
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={handleReschedule}>
                        Reschedule
                      </Button>
                      <Button variant="outline" onClick={handleCancel}>
                        Cancel
                      </Button>
                      {appointment.mode === "Video Call" && <Button>Join Call</Button>}
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            ))}
            <Button className="w-full" onClick={onNavigateToBooking}>
              Book New Appointment
            </Button>
          </CardContent>
        </Card>

        {/* Today's Medications */}
        <Card>
          <CardHeader>
            <CardTitle>Today's Medications</CardTitle>
            <CardDescription>Track your daily medication schedule</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {medicationReminders.map((reminder) => (
              <div key={reminder.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      reminder.taken ? "bg-green-100" : "bg-orange-100"
                    }`}
                  >
                    {reminder.taken ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-orange-600" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium">{reminder.medication}</p>
                    <p className="text-sm text-gray-500">
                      {reminder.time} - {reminder.dosage}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant={reminder.taken ? "default" : "outline"}
                    size="sm"
                    onClick={() => toggleMedication(reminder.id, reminder.medication, reminder.taken)}
                  >
                    {reminder.taken ? "Taken" : "Mark Taken"}
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent Prescriptions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Prescriptions</CardTitle>
          <CardDescription>Your latest prescription packages</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentPrescriptions.map((prescription) => (
              <div key={prescription.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <FileText className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium">{prescription.name}</p>
                    <p className="text-sm text-gray-500">
                      {prescription.medicationCount} medications • Prescribed by {prescription.prescriber}
                    </p>
                    <p className="text-sm text-gray-500">{prescription.date}</p>
                    <p className="text-sm text-gray-600">{prescription.description}</p>
                  </div>
                </div>
                <Badge variant="outline">{prescription.status}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      <ConfirmationDialog
        open={confirmDialog.open}
        onOpenChange={(open) => setConfirmDialog((prev) => ({ ...prev, open }))}
        title={confirmDialog.title}
        description={confirmDialog.description}
        onConfirm={confirmDialog.onConfirm}
        variant={confirmDialog.variant}
      />
    </div>
  )
}
