"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Clock, CheckCircle, AlertCircle, Plus, Calendar, TrendingUp, Bell } from "lucide-react"
import ConfirmationDialog from "./confirmation-dialog"
import { useRef } from "react"

export default function MedicationTracker() {
  const [medications, setMedications] = useState([
    {
      id: 1,
      name: "Lisinopril 10mg",
      dosage: "1 tablet",
      frequency: "Once daily",
      times: ["08:00"],
      taken: [true],
      color: "bg-blue-500",
    },
    {
      id: 2,
      name: "Metformin 500mg",
      dosage: "1 tablet",
      frequency: "Twice daily",
      times: ["08:00", "20:00"],
      taken: [true, false],
      color: "bg-green-500",
    },
    {
      id: 3,
      name: "Vitamin D 1000IU",
      dosage: "1 capsule",
      frequency: "Once daily",
      times: ["08:00"],
      taken: [false],
      color: "bg-yellow-500",
    },
    {
      id: 4,
      name: "Omega-3",
      dosage: "2 capsules",
      frequency: "Twice daily",
      times: ["08:00", "20:00"],
      taken: [true, false],
      color: "bg-purple-500",
    },
  ])

  const [adherenceData] = useState([
    { day: "Mon", percentage: 100 },
    { day: "Tue", percentage: 85 },
    { day: "Wed", percentage: 90 },
    { day: "Thu", percentage: 95 },
    { day: "Fri", percentage: 80 },
    { day: "Sat", percentage: 100 },
    { day: "Sun", percentage: 90 },
  ])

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

  const [dialogOpen, setDialogOpen] = useState(false)
  const [newMedication, setNewMedication] = useState({
    name: "",
    dosage: "",
    frequency: "once",
    times: ["08:00"],
    color: "bg-blue-500",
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

  const toggleMedication = (medicationId: number, timeIndex: number) => {
    const medication = medications.find((med) => med.id === medicationId)
    if (!medication) return

    const currentStatus = medication.taken[timeIndex]
    const action = currentStatus ? "mark as not taken" : "mark as taken"
    const time = medication.times[timeIndex]

    showConfirmDialog(
      "Update Medication Status",
      `Are you sure you want to ${action} for ${medication.name} at ${time}?`,
      () => {
        setMedications((prev) =>
          prev.map((med) => {
            if (med.id === medicationId) {
              const newTaken = [...med.taken]
              newTaken[timeIndex] = !newTaken[timeIndex]
              return { ...med, taken: newTaken }
            }
            return med
          }),
        )
        setConfirmDialog((prev) => ({ ...prev, open: false }))
      },
    )
  }

  const handleCreateMedication = () => {
    const times =
      newMedication.frequency === "once"
        ? [newMedication.times[0]]
        : newMedication.frequency === "twice"
        ? [newMedication.times[0], newMedication.times[1] || "20:00"]
        : newMedication.times

    setMedications((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: newMedication.name,
        dosage: newMedication.dosage,
        frequency:
          newMedication.frequency === "once"
            ? "Once daily"
            : newMedication.frequency === "twice"
            ? "Twice daily"
            : "Custom",
        times,
        taken: times.map(() => false),
        color: newMedication.color,
      },
    ])
    setNewMedication({
      name: "",
      dosage: "",
      frequency: "once",
      times: ["08:00"],
      color: "bg-blue-500",
    })
    setDialogOpen(false)
  }

  const getTodayProgress = () => {
    const totalDoses = medications.reduce((sum, med) => sum + med.times.length, 0)
    const takenDoses = medications.reduce((sum, med) => sum + med.taken.filter(Boolean).length, 0)
    return totalDoses > 0 ? Math.round((takenDoses / totalDoses) * 100) : 0
  }

  const getUpcomingMedications = () => {
    const now = new Date()
    const currentTime = now.getHours() * 100 + now.getMinutes()

    return medications
      .flatMap((med) =>
        med.times.map((time, index) => {
          const [hours, minutes] = time.split(":").map(Number)
          const timeValue = hours * 100 + minutes
          return {
            ...med,
            timeIndex: index,
            time,
            timeValue,
            isPast: timeValue < currentTime,
            taken: med.taken[index],
          }
        }),
      )
      .filter((med) => !med.taken && !med.isPast)
      .sort((a, b) => a.timeValue - b.timeValue)
      .slice(0, 3)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Medication Tracker</h2>
          <p className="text-gray-600">Track your daily medication schedule</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setDialogOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Medication
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add Medication to Tracker</DialogTitle>
              <DialogDescription>Set up a new medication schedule for tracking.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="med-name">Medication Name</Label>
                <Input
                  id="med-name"
                  placeholder="e.g., Lisinopril 10mg"
                  value={newMedication.name}
                  onChange={(e) => setNewMedication((m) => ({ ...m, name: e.target.value }))}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="dosage">Dosage</Label>
                <Input
                  id="dosage"
                  placeholder="e.g., 1 tablet"
                  value={newMedication.dosage}
                  onChange={(e) => setNewMedication((m) => ({ ...m, dosage: e.target.value }))}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="frequency">Frequency</Label>
                <Select
                  value={newMedication.frequency}
                  onValueChange={(value) => setNewMedication((m) => ({ ...m, frequency: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="How often?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="once">Once daily</SelectItem>
                    <SelectItem value="twice">Twice daily</SelectItem>
                    <SelectItem value="custom">Custom schedule</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Times</Label>
                <div className="space-y-2">
                  <Input
                    type="time"
                    value={newMedication.times[0]}
                    onChange={(e) =>
                      setNewMedication((m) => {
                        const times = [...m.times]
                        times[0] = e.target.value
                        return { ...m, times }
                      })
                    }
                  />
                  {(newMedication.frequency === "twice" || newMedication.frequency === "custom") && (
                    <Input
                      type="time"
                      value={newMedication.times[1] || "20:00"}
                      onChange={(e) =>
                        setNewMedication((m) => {
                          const times = [...m.times]
                          times[1] = e.target.value
                          return { ...m, times }
                        })
                      }
                    />
                  )}
                  {newMedication.frequency === "custom" &&
                    newMedication.times.slice(2).map((time, idx) => (
                      <Input
                        key={idx + 2}
                        type="time"
                        value={time}
                        onChange={(e) =>
                          setNewMedication((m) => {
                            const times = [...m.times]
                            times[idx + 2] = e.target.value
                            return { ...m, times }
                          })
                        }
                      />
                    ))}
                  {newMedication.frequency === "custom" && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setNewMedication((m) => ({
                          ...m,
                          times: [...m.times, "08:00"],
                        }))
                      }
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Time
                    </Button>
                  )}
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="color">Color</Label>
                <div className="flex space-x-2">
                  {["bg-blue-500", "bg-green-500", "bg-yellow-500", "bg-purple-500", "bg-red-500", "bg-pink-500"].map(
                    (color) => (
                      <button
                        key={color}
                        type="button"
                        className={`w-8 h-8 rounded-full ${color} border-2 ${
                          newMedication.color === color ? "border-black" : "border-gray-300"
                        }`}
                        onClick={() => setNewMedication((m) => ({ ...m, color }))}
                      />
                    ),
                  )}
                </div>
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateMedication}>Create</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Today's Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="w-5 h-5 mr-2" />
            Today's Progress
          </CardTitle>
          <CardDescription>Your medication adherence for today</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Overall Progress</span>
              <span className="text-sm text-gray-500">{getTodayProgress()}%</span>
            </div>
            <Progress value={getTodayProgress()} className="w-full" />
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-500">Doses Taken</p>
                <p className="font-semibold">
                  {medications.reduce((sum, med) => sum + med.taken.filter(Boolean).length, 0)} /{" "}
                  {medications.reduce((sum, med) => sum + med.times.length, 0)}
                </p>
              </div>
              <div>
                <p className="text-gray-500">Next Dose</p>
                <p className="font-semibold">
                  {getUpcomingMedications().length > 0 ? getUpcomingMedications()[0].time : "All done!"}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Today's Schedule */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Clock className="w-5 h-5 mr-2" />
            Today's Schedule
          </CardTitle>
          <CardDescription>Mark medications as taken</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {medications.map((medication) => (
              <div key={medication.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded-full ${medication.color}`} />
                    <div>
                      <h4 className="font-medium">{medication.name}</h4>
                      <p className="text-sm text-gray-500">
                        {medication.dosage} • {medication.frequency}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  {medication.times.map((time, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Checkbox
                        id={`${medication.id}-${index}`}
                        checked={medication.taken[index]}
                        onCheckedChange={() => toggleMedication(medication.id, index)}
                      />
                      <label
                        htmlFor={`${medication.id}-${index}`}
                        className={`text-sm cursor-pointer ${
                          medication.taken[index] ? "line-through text-gray-500" : ""
                        }`}
                      >
                        {time}
                      </label>
                      {medication.taken[index] ? (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-orange-500" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Upcoming Doses */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Bell className="w-5 h-5 mr-2" />
            Upcoming Doses
          </CardTitle>
          <CardDescription>Your next scheduled medications</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {getUpcomingMedications().length > 0 ? (
              getUpcomingMedications().map((med, index) => (
                <div
                  key={`${med.id}-${med.timeIndex}`}
                  className="flex items-center justify-between p-3 border rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${med.color}`} />
                    <div>
                      <p className="font-medium">{med.name}</p>
                      <p className="text-sm text-gray-500">
                        {med.dosage} at {med.time}
                      </p>
                    </div>
                  </div>
                  <Button size="sm" onClick={() => toggleMedication(med.id, med.timeIndex)}>
                    Mark Taken
                  </Button>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500 py-4">No upcoming doses for today!</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Weekly Adherence */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="w-5 h-5 mr-2" />
            Weekly Adherence
          </CardTitle>
          <CardDescription>Your medication adherence over the past week</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {adherenceData.map((day) => (
              <div key={day.day} className="flex items-center space-x-4">
                <div className="w-12 text-sm font-medium">{day.day}</div>
                <div className="flex-1">
                  <Progress value={day.percentage} className="w-full" />
                </div>
                <div className="w-12 text-sm text-right">{day.percentage}%</div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Average adherence:</strong>{" "}
              {Math.round(adherenceData.reduce((sum, day) => sum + day.percentage, 0) / adherenceData.length)}%
            </p>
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
