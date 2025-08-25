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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileText, Plus, Camera, Upload, Eye, Calendar, User, Pill, Edit, Trash2, Hospital } from "lucide-react"
import ConfirmationDialog from "./confirmation-dialog"
import z from "zod"

interface Medication {
  id: number
  name: string
  dosage: string
  frequency: string
  startDate: string
  endDate: string
  reason: string
  description: string
  status: string
}

interface Prescription {
  id: number
  name: string
  prescriber: string
  dateAdded: string
  description: string
  image: string
  status: string
  medications: Medication[]
}

const PrescriptionSchema = z.object({
  doctor: z.string(),
  hospital: z.string(),
  description: z.string().min(1, {message: "Date of birth is required"}),
  image: z.string().min(6, {message: "Password must be at least 6 characters long"}),
})
  
export default function EnhancedPrescriptionsSection() {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([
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
    {
      id: 2,
      name: "Diabetes Care Package",
      prescriber: "Dr. Johnson",
      dateAdded: "2024-01-08",
      description: "Comprehensive diabetes management",
      image: "/placeholder.svg?height=200&width=200",
      status: "Active",
      medications: [
        {
          id: 3,
          name: "Metformin 500mg",
          dosage: "1 tablet",
          frequency: "Twice daily",
          startDate: "2024-01-08",
          endDate: "2024-07-08",
          reason: "Type 2 diabetes management",
          description: "Take with meals to reduce stomach upset",
          status: "Active",
        },
        {
          id: 4,
          name: "Glipizide 5mg",
          dosage: "1 tablet",
          frequency: "Once daily",
          startDate: "2024-01-08",
          endDate: "2024-07-08",
          reason: "Blood sugar control",
          description: "Take 30 minutes before breakfast",
          status: "Active",
        },
      ],
    },
  ])

  const [editingPrescription, setEditingPrescription] = useState<Prescription | null>(null)
  const [editingMedication, setEditingMedication] = useState<Medication | null>(null)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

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

  const [dialogOpen, setDialogOpen] = useState(false);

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

  const addMedicationToPrescription = (prescriptionId: number, medication: Omit<Medication, "id">) => {
    setPrescriptions((prev) =>
      prev.map((prescription) => {
        if (prescription.id === prescriptionId) {
          const newMedication = {
            ...medication,
            id: Date.now(), // Simple ID generation
          }
          return {
            ...prescription,
            medications: [...prescription.medications, newMedication],
          }
        }
        return prescription
      }),
    )
  }

  const updateMedication = (prescriptionId: number, medicationId: number, updatedMedication: Medication) => {
    setPrescriptions((prev) =>
      prev.map((prescription) => {
        if (prescription.id === prescriptionId) {
          return {
            ...prescription,
            medications: prescription.medications.map((med) => (med.id === medicationId ? updatedMedication : med)),
          }
        }
        return prescription
      }),
    )
  }

  const deleteMedication = (prescriptionId: number, medicationId: number, medicationName: string) => {
    showConfirmDialog(
      "Delete Medication",
      `Are you sure you want to delete "${medicationName}" from this prescription? This action cannot be undone.`,
      () => {
        setPrescriptions((prev) =>
          prev.map((prescription) => {
            if (prescription.id === prescriptionId) {
              return {
                ...prescription,
                medications: prescription.medications.filter((med) => med.id !== medicationId),
              }
            }
            return prescription
          }),
        )
        setConfirmDialog((prev) => ({ ...prev, open: false }))
      },
      "destructive",
    )
  }

  const handleRequestRefill = (prescriptionName: string) => {
    showConfirmDialog(
      "Request Refill",
      `Are you sure you want to request a refill for "${prescriptionName}"? Your pharmacist will be notified.`,
      () => {
        console.log("Refill requested for:", prescriptionName)
        setConfirmDialog((prev) => ({ ...prev, open: false }))
      },
    )
  }

  const [newPrescription, setNewPrescription] = useState({
    name: "",
    prescriber: "",
    description: "",
    image: "",
    status: "Active",
    medications: [],
  });

  const handleCreatePrescription = () => {

    const startDate = new Date().toISOString().slice(0, 10);
    const endDateObj = new Date();
    endDateObj.setDate(endDateObj.getDate() + 7);
    const endDate = endDateObj.toISOString().slice(0, 10);
    // Define default medications
    const defaultMedications = [
      {
        id: Date.now(), // or use a better unique ID generator if needed
        name: "Amoxicillin",
        dosage: "100 mg",
        frequency: "3 daily",
        startDate,
        endDate, // <-- 7 days after startDate
        reason: "",
        description: "",
        status: "Active",
      },
      // Add more default medications if needed
    ];

    setPrescriptions((prev) => [
      ...prev,
      {
        id: Date.now(),
        ...newPrescription,
        dateAdded: new Date().toISOString().slice(0, 10),
        image: selectedImage || "/placeholder.svg?height=200&width=200",
        medications: defaultMedications, // <-- Add default medications here
      },
    ]);
    // Reset form fields
    setNewPrescription({
      name: "",
      prescriber: "",
      description: "",
      image: "",
      status: "Active",
      medications: [],
    });
    setSelectedImage(null);
    setDialogOpen(false); // Close the dialog
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Prescriptions</h2>
          <p className="text-gray-600">Manage your prescription packages and medications</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Prescription
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add New Prescription</DialogTitle>
              <DialogDescription>Create a new prescription package to manage multiple medications.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="prescription-name">Prescription Name</Label>
                <Input
                  id="prescription-name"
                  placeholder="e.g., Hypertension Management"
                  value={newPrescription.name}
                  onChange={e => setNewPrescription(p => ({ ...p, name: e.target.value }))}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="prescriber">Prescribing Doctor</Label>
                <Input
                  id="prescriber"
                  placeholder="e.g., Dr. Smith"
                  value={newPrescription.prescriber}
                  onChange={e => setNewPrescription(p => ({ ...p, prescriber: e.target.value }))}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Brief description of this prescription package..."
                  className="resize-none"
                  value={newPrescription.description}
                  onChange={e => setNewPrescription(p => ({ ...p, description: e.target.value }))}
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
              <Button onClick={handleCreatePrescription}>Create Prescription</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Prescriptions List */}
      <div className="space-y-4">
        {prescriptions.map((prescription) => (
          <Card key={prescription.id}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-8 h-8 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-semibold text-lg">{prescription.name}</h3>
                      <Badge variant={getStatusColor(prescription.status)}>{prescription.status}</Badge>
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-2" />
                        Prescribed by {prescription.prescriber}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        Added on {prescription.dateAdded}
                      </div>
                      <p className="mt-2">{prescription.description}</p>
                      <p className="font-medium">{prescription.medications.length} medications in this prescription</p>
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
                    <Button variant="outline" size="sm" onClick={() => handleRequestRefill(prescription.name)}>
                      Request Refill
                    </Button>
                  )}
                  <Button variant="outline" size="sm" onClick={() => setEditingPrescription(prescription)}>
                    <Edit className="w-4 h-4 mr-2" />
                    Manage Medications
                  </Button>
                </div>
              </div>

              {/* Medications List */}
              <div className="border-t pt-4">
                <h4 className="font-medium mb-3">Medications in this prescription:</h4>
                <div className="space-y-2">
                  {prescription.medications.map((medication) => (
                    <div key={medication.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Pill className="w-4 h-4 text-purple-600" />
                        <div>
                          <p className="font-medium text-sm">{medication.name}</p>
                          <p className="text-xs text-gray-500">
                            {medication.dosage} • {medication.frequency} • {medication.reason}
                          </p>
                        </div>
                      </div>
                      <Badge variant={getStatusColor(medication.status)} className="text-xs">
                        {medication.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Medication Management Dialog */}
      {editingPrescription && (
        <Dialog open={!!editingPrescription} onOpenChange={() => setEditingPrescription(null)}>
          <DialogContent className="sm:max-w-[700px] max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Manage Medications - {editingPrescription.name}</DialogTitle>
              <DialogDescription>Add, edit, or remove medications from this prescription</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              {/* Add New Medication */}
              <div className="border rounded-lg p-4">
                <h4 className="font-medium mb-3">Add New Medication</h4>
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="Medication name" />
                  <Input placeholder="Dosage" />
                  <Input placeholder="Frequency" />
                  <Input placeholder="Reason for use" />
                  <Input type="date" placeholder="Start date" />
                  <Input type="date" placeholder="End date" />
                </div>
                <Textarea placeholder="Additional notes..." className="mt-2 resize-none" />
                <Button size="sm" className="mt-2" onClick={() => {addMedicationToPrescription(editingPrescription.id, {
                  name: "med 1",
                  dosage: "asdasd",
                  frequency: "asds",
                  startDate: "asdsa",
                  endDate: "asds",
                  reason: "asd",
                  description: "asdsad",
                  status: "Active",
                })}}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Medication
                </Button>
              </div>

              {/* Existing Medications */}
              <div className="space-y-3">
                <h4 className="font-medium">Current Medications</h4>
                {editingPrescription.medications.map((medication) => (
                  <div key={medication.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h5 className="font-medium">{medication.name}</h5>
                        <p className="text-sm text-gray-600">{medication.reason}</p>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" onClick={() => setEditingMedication(medication)}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => deleteMedication(editingPrescription.id, medication.id, medication.name)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p>
                          <strong>Dosage:</strong> {medication.dosage}
                        </p>
                        <p>
                          <strong>Frequency:</strong> {medication.frequency}
                        </p>
                      </div>
                      <div>
                        <p>
                          <strong>Start:</strong> {medication.startDate}
                        </p>
                        <p>
                          <strong>End:</strong> {medication.endDate}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">{medication.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Edit Medication Dialog */}
      {editingMedication && (
        <Dialog open={!!editingMedication} onOpenChange={() => setEditingMedication(null)}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Edit Medication</DialogTitle>
              <DialogDescription>Update medication details</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label>Medication Name</Label>
                <Input defaultValue={editingMedication.name} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label>Dosage</Label>
                  <Input defaultValue={editingMedication.dosage} />
                </div>
                <div className="grid gap-2">
                  <Label>Frequency</Label>
                  <Input defaultValue={editingMedication.frequency} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label>Start Date</Label>
                  <Input type="date" defaultValue={editingMedication.startDate} />
                </div>
                <div className="grid gap-2">
                  <Label>End Date</Label>
                  <Input type="date" defaultValue={editingMedication.endDate} />
                </div>
              </div>
              <div className="grid gap-2">
                <Label>Reason for Use</Label>
                <Input defaultValue={editingMedication.reason} />
              </div>
              <div className="grid gap-2">
                <Label>Status</Label>
                <Select defaultValue={editingMedication.status}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Paused">Paused</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                    <SelectItem value="Discontinued">Discontinued</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Description/Notes</Label>
                <Textarea defaultValue={editingMedication.description} className="resize-none" />
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setEditingMedication(null)}>
                Cancel
              </Button>
              <Button onClick={() => updateMedication}>Save Changes</Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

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
              {prescriptions.reduce((sum, p) => sum + p.medications.length, 0)} total medications
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Medications</CardTitle>
            <Pill className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {prescriptions.reduce((sum, p) => sum + p.medications.filter((m) => m.status === "Active").length, 0)}
            </div>
            <p className="text-xs text-muted-foreground">Currently taking</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">Need attention</p>
          </CardContent>
        </Card>
      </div>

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
