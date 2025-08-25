"use client"
import AuthPage from "@/app/components/auth-page";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  return (
    <AuthPage
      mode="login"
      onBack={() => router.back()}
      onLogin={() => router.push("/dashboard")} 
      onSwitchMode={() => router.push("/register")}
    />
  );
}