"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent } from "@/components/ui/tabs"
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Pill, Home, FileText, CalendarDays, Bell } from "lucide-react"
import DashboardOverview from "../components/dashboard-overview"
import AppointmentsSection from "../components/appointments-section"
import MedicationTracker from "../components/medication-tracker"
import AppointmentBookingPage from "../components/appointment-booking-page"
import EnhancedPrescriptionsSection from "../components/enhanced-prescriptions-section"
import { useRouter } from "next/navigation"
import { UserCircle } from "lucide-react";
import RequireAuth from "../components/RequireAuth"

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [currentPage, setCurrentPage] = useState("dashboard")
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; patientId: string } | null>(null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/")
  }

   useEffect(() => {
    const token = localStorage.getItem("token");

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/me`, {
        method: "GET",
        headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        },
    })
        .then((res) => {
        if (!res.ok) throw new Error("Unauthorized");
        return res.json();
        })
        .then((data) => {
        setUser({
            name: `${data.patient.user.firstName} ${data.patient.user.lastName}` || "Unknown",
            patientId: data.patientId || "N/A",
        });
        })
        .catch(() => {
            console.error("Failed to fetch user data");
        setUser({ name: "Unknown", patientId: "N/A" });
        });
    }, []);

  return (
    <RequireAuth>
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Pill className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-semibold text-gray-900">SmartPharmacy</h1>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <Bell className="w-5 h-5" />
            </Button>
            {/* <Avatar>
              <AvatarImage src="/placeholder.svg?height=32&width=32" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar> */}
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                <UserCircle className="w-6 h-6 text-gray-500" />
            </div>

            <div className="text-sm">
              <p className="font-medium">{user?.name}</p>
              <p className="text-gray-500">Patient ID: #12987</p>
            </div>
            <Button variant="ghost" onClick={handleLogout}>
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 min-h-screen">
          <nav className="p-4 space-y-2">
            <Button
              variant={activeTab === "overview" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => {
                setCurrentPage("dashboard")
                setActiveTab("overview")
              }}
            >
              <Home className="w-4 h-4 mr-2" />
              Dashboard
            </Button>
            <Button
              variant={activeTab === "appointments" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => {
                setCurrentPage("dashboard")
                setActiveTab("appointments")
              }}
            >
              <CalendarDays className="w-4 h-4 mr-2" />
              Appointments
            </Button>
            <Button
              variant={activeTab === "prescriptions" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => {
                setCurrentPage("dashboard")
                setActiveTab("prescriptions")
              }}
            >
              <FileText className="w-4 h-4 mr-2" />
              Prescriptions
            </Button>
            <Button
              variant={activeTab === "medications" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => {
                setCurrentPage("dashboard")
                setActiveTab("medications")
              }}
            >
              <Pill className="w-4 h-4 mr-2" />
              Medication Tracker
            </Button>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-6">
          {currentPage === "dashboard" && (
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsContent value="overview">
                <DashboardOverview onNavigateToBooking={() => setCurrentPage("booking")} />
              </TabsContent>
              <TabsContent value="appointments">
                <AppointmentsSection />
              </TabsContent>
              <TabsContent value="prescriptions">
                <EnhancedPrescriptionsSection />
              </TabsContent>
              <TabsContent value="medications">
                <MedicationTracker />
              </TabsContent>
            </Tabs>
          )}

          {currentPage === "booking" && <AppointmentBookingPage onBack={() => setCurrentPage("dashboard")} />}
        </main>
      </div>
    </div>
    </RequireAuth>
  )
}