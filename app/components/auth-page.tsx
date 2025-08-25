"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Pill, Eye, EyeOff } from "lucide-react"
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { PHONE_NUMBER_WITH_COUNTRYCODE, VALIDATE_EMAIL } from "../utils/regexPatterns"

interface AuthPageProps {
  mode: "login" | "register"
  onBack: () => void
  onLogin: () => void
  onSwitchMode: () => void
}

const SignUpSchema = z.object({
  firstName: z.string().min(1, {message: "First name is required"}),
  lastName: z.string().min(1, {message: "Last name is required"}),
  phone: z.string().min(1, "Phone number is required").regex(PHONE_NUMBER_WITH_COUNTRYCODE, {message: "Invalid phone number format"}),
  dateOfBirth: z.string().min(1, {message: "Date of birth is required"}),
  email: z.string().min(1, {message: "Email is required"}).regex(VALIDATE_EMAIL, {message: "Invalid email format"}),
  password: z.string().min(6, {message: "Password must be at least 6 characters long"}),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

const SignInSchema = z.object({
  email: z.string().min(1, {message: "Email is required"}).regex(VALIDATE_EMAIL, {message: "Invalid email format"}),
  password: z.string().min(6),
});

export default function AuthPage({ mode, onBack, onLogin, onSwitchMode }: AuthPageProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    password: "",
    confirmPassword: "",
    // agreeToTerms: false,
  });

  const signUpForm = useForm<z.infer<typeof SignUpSchema>>({
    mode: 'all',
    resolver: zodResolver(SignUpSchema),
    defaultValues: {}
  });

  const signInForm = useForm<z.infer<typeof SignInSchema>>({
    mode: 'all',
    resolver: zodResolver(SignInSchema),
    defaultValues: {}
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = async(e: React.FormEvent) => {
    e.preventDefault()
    
    if(mode === "register") {
      const isValid = await signUpForm.trigger();
      if (!isValid) {
        console.error("Form validation failed")
        return;
      }
      signUp();
    }else{
      const isValid = await signInForm.trigger();
      if (!isValid) {
        console.error("Form validation failed")
        return;
      }
      signIn();
    }
  }

  const signUp = async() => {
    try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/signup`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        })

        const result = await response.json()

        if (response.ok) {
          onSwitchMode(); // Switch to login mode after successful registration
        } else {
          console.error("Login failed:", result.message)
        }
      } catch (error) {
        console.error("Error submitting form:", error)
      }
  }

  const signIn = async() => {
    try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        })

        const result = await response.json()

        if (response.ok) {
           if (result.token) {
            localStorage.setItem("token", result.token);
          } 
          onLogin() // Navigate to dashboard
        } else {
          console.error("Login failed:", result.message)
        }
      } catch (error) {
        console.error("Error submitting form:", error)
      }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Button variant="ghost" size="sm" onClick={onBack} className="mr-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Pill className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900">SmartPharmacy</h1>
          </div>
        </div>

        <Card className="shadow-xl border-0">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">{mode === "login" ? "Welcome Back" : "Create Your Account"}</CardTitle>
            <CardDescription>
              {mode === "login"
                ? "Sign in to access your health dashboard"
                : "Join thousands of patients managing their health with SmartPharmacy"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "register" && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        {...signUpForm.register("firstName")}
                        id="firstName"
                        placeholder="John"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange("firstName", e.target.value)}
                        required
                      />
                      {signUpForm.formState.errors.firstName && (
                        <div className="mt-1 text-xs text-red-500 sm:mt-2 sm:text-sm">
                          {signUpForm.formState.errors.firstName.message}
                        </div>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        {...signUpForm.register("lastName")}
                        id="lastName"
                        placeholder="Doe"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange("lastName", e.target.value)}
                        required
                      />
                      {signUpForm.formState.errors.lastName && (
                        <div className="mt-1 text-xs text-red-500 sm:mt-2 sm:text-sm">
                          {signUpForm.formState.errors.lastName.message}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      {...signUpForm.register("phone")}
                      id="phone"
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      required
                    />
                    {signUpForm.formState.errors.phone && (
                      <div className="mt-1 text-xs text-red-500 sm:mt-2 sm:text-sm">
                        {signUpForm.formState.errors.phone.message}
                      </div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth">Date of Birth</Label>
                    <Input
                      {...signUpForm.register("dateOfBirth")}
                      id="dateOfBirth"
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                      required
                    />
                    {signUpForm.formState.errors.dateOfBirth && (
                      <div className="mt-1 text-xs text-red-500 sm:mt-2 sm:text-sm">
                        {signUpForm.formState.errors.dateOfBirth.message}
                      </div>
                    )}
                  </div>
                </>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  {...(mode === "register" ? signUpForm.register("email") : signInForm.register("email"))}
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                />
                {(mode === "register" ? signUpForm.formState.errors.email : signInForm.formState.errors.email) && (
                  <div className="mt-1 text-xs text-red-500 sm:mt-2 sm:text-sm">
                    {(mode === "register" ? signUpForm.formState.errors.email : signInForm.formState.errors.email)?.message}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    {...(mode === "register" ? signUpForm.register("password") : signInForm.register("password"))}
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
                {(mode === "register" ? signUpForm.formState.errors.password : signInForm.formState.errors.password) && (
                  <div className="mt-1 text-xs text-red-500 sm:mt-2 sm:text-sm">
                    {(mode === "register" ? signUpForm.formState.errors.password : signInForm.formState.errors.password)?.message}
                  </div>
                )}
              </div>

              {mode === "register" && (
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <div className="relative">
                    <Input
                      {...signUpForm.register("confirmPassword")}
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                  {signUpForm.formState.errors.confirmPassword && (
                    <div className="mt-1 text-xs text-red-500 sm:mt-2 sm:text-sm">
                      {signUpForm.formState.errors.confirmPassword.message}
                    </div>
                  )}
                </div>
              )}

              {/* {mode === "register" && (
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="terms"
                    checked={formData.agreeToTerms}
                    onCheckedChange={(checked) => handleInputChange("agreeToTerms", checked as boolean)}
                  />
                  <Label htmlFor="terms" className="text-sm">
                    I agree to the{" "}
                    <a href="#" className="text-blue-600 hover:underline">
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a href="#" className="text-blue-600 hover:underline">
                      Privacy Policy
                    </a>
                  </Label>
                </div>
              )} */}

              <Button type="submit" className="w-full" size="lg">
                {mode === "login" ? "Sign In" : "Create Account"}
              </Button>

              {/* <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <Separator className="w-full" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-muted-foreground">Or continue with</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" type="button">
                  <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="currentColor"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Google
                </Button>
                <Button variant="outline" type="button">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  Facebook
                </Button>
              </div> */}
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
                <button onClick={onSwitchMode} className="text-blue-600 hover:underline font-medium">
                  {mode === "login" ? "Sign up" : "Sign in"}
                </button>
              </p>
            </div>
          </CardContent>
        </Card>

        {mode === "register" && (
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500">
              By creating an account, you agree to our Terms of Service and Privacy Policy. Your health information is
              protected by HIPAA compliance.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
