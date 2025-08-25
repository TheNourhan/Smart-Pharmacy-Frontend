"use client"

import LandingPage from "./components/landing-page"
import { useRouter } from "next/navigation"

export default function Home() {
  const router = useRouter();

  return (
    <LandingPage
      onNavigateToLogin={() => router.push("/login")}
      onNavigateToRegister={() => router.push("/signup")}
    />
  )
}