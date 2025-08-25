"use client"
import AuthPage from "@/app/components/auth-page";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  return (
    <AuthPage
      mode="register"
      onBack={() => router.back()}
      onLogin={() => router.push("/login")}
      onSwitchMode={() => router.push("/login")}
    />
  );
}