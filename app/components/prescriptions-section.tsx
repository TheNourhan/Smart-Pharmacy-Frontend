"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { FileText, Plus, Camera, Upload, Eye, Calendar, User, Pill } from "lucide-react"

export default function PrescriptionsSection() {
  const [prescriptions, setPrescriptions] = useState([
    {
      id: 1,
      name: "Hypertension Management",
      prescriber: "Dr. Smith",
      dateAdded: "2024-01-10",
      description: "Blood pressure management medications",
      image: "/placeholder.svg?height=200&width=200",
      status: "Active",
      medications: [
        {
          id: 1,
          name: "Lisinopril 10mg",
          dosage: "1 tablet",
          frequency: "Once daily",
          startDate: "2024-01-10",
          endDate: "2024-04-10",
          reason: "High blood pressure control",
          description: "Take with food, monitor blood pressure",
          status: "Active",
        },
        {
          id: 2,
          name: "Hydrochlorothiazide 25mg",
          dosage: "1 tablet",
          frequency: "Once daily",
          startDate: "2024-01-10",
          endDate: "2024-04-10",
          reason: "Diuretic for blood pressure",
          description: "Take in the morning",
          status: "Active",
        },
      ],
    },
  ])

  // Add state for editing
  const [editingPrescription, setEditingPrescription] = useState(null)
  const [editingMedication, setEditingMedication] = useState(null)

  const fileInputRef = useRef<HTMLInputElement>(null)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "default"
      case "Expired":
        return "destructive"
      case "Pending":
        return "secondary"
      default:
        return "secondary"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Prescriptions</h2>
          <p className="text-gray-600">Manage your prescription medications</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Prescription
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add New Prescription</DialogTitle>
              <DialogDescription>Add a new prescription to track your medications.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="medication">Medication Name</Label>
                <Input id="medication" placeholder="e.g., Lisinopril 10mg" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="prescriber">Prescribing Doctor</Label>
                <Input id="prescriber" placeholder="e.g., Dr. Smith" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="dosage">Dosage</Label>
                  <Input id="dosage" placeholder="e.g., Once daily" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input id="quantity" placeholder="e.g., 30 tablets" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="date">Date Prescribed</Label>
                  <Input id="date" type="date" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="refills">Refills Remaining</Label>
                  <Input id="refills" type="number" placeholder="0" />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  placeholder="Special instructions, side effects to monitor, etc."
                  className="resize-none"
                />
              </div>
              <div className="grid gap-2">
                <Label>Prescription Image</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  {selectedImage ? (
                    <div className="space-y-2">
                      <img
                        src={selectedImage || "/placeholder.svg"}
                        alt="Prescription"
                        className="mx-auto h-32 w-32 object-cover rounded-lg"
                      />
                      <Button variant="outline" size="sm" onClick={() => setSelectedImage(null)}>
                        Remove Image
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Camera className="mx-auto h-12 w-12 text-gray-400" />
                      <div className="space-y-1">
                        <p className="text-sm font-medium">Upload prescription image</p>
                        <p className="text-xs text-gray-500">PNG, JPG up to 10MB</p>
                      </div>
                      <div className="flex justify-center space-x-2">
                        <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
                          <Upload className="w-4 h-4 mr-2" />
                          Upload File
                        </Button>
                        <Button variant="outline" size="sm">
                          <Camera className="w-4 h-4 mr-2" />
                          Take Photo
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline">Cancel</Button>
              <Button>Add Prescription</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Prescriptions List */}
      <div className="space-y-4">
        {prescriptions.map((prescription) => (
          <Card key={prescription.id}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Pill className="w-8 h-8 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-semibold text-lg">{prescription.name}</h3>
                      <Badge variant={getStatusColor(prescription.status)}>{prescription.status}</Badge>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                      <div className="space-y-1">
                        <div className="flex items-center">
                          <User className="w-4 h-4 mr-2" />
                          Prescribed by {prescription.prescriber}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-2" />
                          {prescription.dateAdded}
                        </div>
                        <div className="flex items-center">
                          <Pill className="w-4 h-4 mr-2" />
                          {prescription.medications.length} Medications
                        </div>
                      </div>
                      <div className="space-y-1">
                        <p>
                          <strong>Description:</strong> {prescription.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-2" />
                        View Image
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[400px]">
                      <DialogHeader>
                        <DialogTitle>Prescription Image</DialogTitle>
                        <DialogDescription>{prescription.name}</DialogDescription>
                      </DialogHeader>
                      <div className="py-4">
                        <img
                          src={prescription.image || "/placeholder.svg"}
                          alt={`Prescription for ${prescription.name}`}
                          className="w-full h-auto rounded-lg border"
                        />
                      </div>
                    </DialogContent>
                  </Dialog>
                  {prescription.status === "Active" && (
                    <Button variant="outline" size="sm">
                      Request Refill
                    </Button>
                  )}
                  <Button variant="outline" size="sm" onClick={() => setEditingPrescription(prescription)}>
                    Edit Medications
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Prescriptions</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{prescriptions.filter((p) => p.status === "Active").length}</div>
            <p className="text-xs text-muted-foreground">
              {prescriptions.filter((p) => p.medications.length === 0).length} need refills
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expired Prescriptions</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{prescriptions.filter((p) => p.status === "Expired").length}</div>
            <p className="text-xs text-muted-foreground">May need renewal</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Refills</CardTitle>
            <Pill className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{prescriptions.reduce((sum, p) => sum + p.medications.length, 0)}</div>
            <p className="text-xs text-muted-foreground">Available refills</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
