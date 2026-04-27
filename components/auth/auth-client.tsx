"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Eye, EyeOff } from "lucide-react"
import { toast } from "sonner"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuthStore } from "@/lib/stores/auth-store"
import {
  loginSchema,
  type LoginValues,
  registerSchema,
  type RegisterValues,
  recoverSchema,
  type RecoverValues,
} from "@/lib/validation"

type Mode = "login" | "register" | "recover"

export function AuthClient() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const login = useAuthStore((s) => s.login)
  const user = useAuthStore((s) => s.user)
  const [mode, setMode] = useState<Mode>(
    (searchParams.get("mode") as Mode) || "login",
  )
  const redirect = searchParams.get("redirect") || "/profile"

  // If already signed in, bounce
  useEffect(() => {
    if (user) router.replace(redirect)
  }, [user, redirect, router])

  return (
    <div className="mx-auto max-w-md px-4 py-16 md:py-24">
      <header className="text-center">
        <p className="text-[11px] tracking-[0.24em] uppercase text-muted-foreground">
          Account
        </p>
        <h1 className="mt-3 font-serif text-4xl text-primary text-balance">
          {mode === "login" && "Welcome back"}
          {mode === "register" && "Create account"}
          {mode === "recover" && "Reset password"}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {mode === "login" && "Sign in to access your rituals and orders."}
          {mode === "register" && "Join the Maison and receive your first sample."}
          {mode === "recover" && "Enter your email and we will send a reset link."}
        </p>
      </header>

      <Tabs value={mode} onValueChange={(v) => setMode(v as Mode)} className="mt-10">
        <TabsList className="grid w-full grid-cols-3 rounded-none bg-transparent border-b border-border h-auto p-0 gap-0">
          <TabsTrigger
            value="login"
            className="rounded-none border-b-2 border-transparent bg-transparent pb-3 text-[11px] tracking-[0.16em] uppercase data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent shadow-none"
          >
            Sign in
          </TabsTrigger>
          <TabsTrigger
            value="register"
            className="rounded-none border-b-2 border-transparent bg-transparent pb-3 text-[11px] tracking-[0.16em] uppercase data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent shadow-none"
          >
            Register
          </TabsTrigger>
          <TabsTrigger
            value="recover"
            className="rounded-none border-b-2 border-transparent bg-transparent pb-3 text-[11px] tracking-[0.16em] uppercase data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent shadow-none"
          >
            Recover
          </TabsTrigger>
        </TabsList>

        <TabsContent value="login" className="pt-8">
          <LoginForm
            onSuccess={(values) => {
              login(
                {
                  id: "u-1",
                  email: values.email,
                  firstName: "Alexandra",
                  lastName: "Bellamy",
                  createdAt: new Date().toISOString(),
                },
                "mock-token-" + Date.now(),
              )
              toast.success("Welcome back")
              router.replace(redirect)
            }}
          />
        </TabsContent>

        <TabsContent value="register" className="pt-8">
          <RegisterForm
            onSuccess={(values) => {
              login(
                {
                  id: "u-1",
                  email: values.email,
                  firstName: values.firstName,
                  lastName: values.lastName,
                  createdAt: new Date().toISOString(),
                },
                "mock-token-" + Date.now(),
              )
              toast.success("Account created")
              router.replace(redirect)
            }}
          />
        </TabsContent>

        <TabsContent value="recover" className="pt-8">
          <RecoverForm
            onSuccess={(values) => {
              toast.success(`Reset link sent to ${values.email}`)
              setMode("login")
            }}
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function LoginForm({ onSuccess }: { onSuccess: (v: LoginValues) => void }) {
  const [showPwd, setShowPwd] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) })

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSuccess)} noValidate>
      <FieldRow label="Email" error={errors.email?.message}>
        <Input
          type="email"
          autoComplete="email"
          {...register("email")}
          className="h-12 rounded-none border-foreground/30"
        />
      </FieldRow>
      <FieldRow label="Password" error={errors.password?.message}>
        <div className="relative">
          <Input
            type={showPwd ? "text" : "password"}
            autoComplete="current-password"
            {...register("password")}
            className="h-12 rounded-none border-foreground/30 pr-11"
          />
          <button
            type="button"
            onClick={() => setShowPwd((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            aria-label={showPwd ? "Hide password" : "Show password"}
          >
            {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </FieldRow>
      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-12 w-full rounded-none tracking-[0.14em] uppercase text-xs"
      >
        Sign in
      </Button>
    </form>
  )
}

function RegisterForm({ onSuccess }: { onSuccess: (v: RegisterValues) => void }) {
  const [showPwd, setShowPwd] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({ resolver: zodResolver(registerSchema) })

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSuccess)} noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <FieldRow label="First name" error={errors.firstName?.message}>
          <Input
            autoComplete="given-name"
            {...register("firstName")}
            className="h-12 rounded-none border-foreground/30"
          />
        </FieldRow>
        <FieldRow label="Last name" error={errors.lastName?.message}>
          <Input
            autoComplete="family-name"
            {...register("lastName")}
            className="h-12 rounded-none border-foreground/30"
          />
        </FieldRow>
      </div>
      <FieldRow label="Email" error={errors.email?.message}>
        <Input
          type="email"
          autoComplete="email"
          {...register("email")}
          className="h-12 rounded-none border-foreground/30"
        />
      </FieldRow>
      <FieldRow
        label="Password"
        error={errors.password?.message}
        hint="At least 8 characters with one uppercase letter and one number"
      >
        <div className="relative">
          <Input
            type={showPwd ? "text" : "password"}
            autoComplete="new-password"
            {...register("password")}
            className="h-12 rounded-none border-foreground/30 pr-11"
          />
          <button
            type="button"
            onClick={() => setShowPwd((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            aria-label={showPwd ? "Hide password" : "Show password"}
          >
            {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </FieldRow>
      <FieldRow label="Confirm password" error={errors.confirmPassword?.message}>
        <Input
          type={showPwd ? "text" : "password"}
          autoComplete="new-password"
          {...register("confirmPassword")}
          className="h-12 rounded-none border-foreground/30"
        />
      </FieldRow>
      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-12 w-full rounded-none tracking-[0.14em] uppercase text-xs"
      >
        Create account
      </Button>
    </form>
  )
}

function RecoverForm({ onSuccess }: { onSuccess: (v: RecoverValues) => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RecoverValues>({ resolver: zodResolver(recoverSchema) })

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSuccess)} noValidate>
      <FieldRow label="Email" error={errors.email?.message}>
        <Input
          type="email"
          autoComplete="email"
          {...register("email")}
          className="h-12 rounded-none border-foreground/30"
        />
      </FieldRow>
      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-12 w-full rounded-none tracking-[0.14em] uppercase text-xs"
      >
        Send reset link
      </Button>
    </form>
  )
}

function FieldRow({
  label,
  error,
  hint,
  children,
}: {
  label: string
  error?: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label className="text-[11px] tracking-[0.16em] uppercase text-foreground">
        {label}
      </Label>
      {children}
      {hint && !error && <p className="text-[11px] text-muted-foreground">{hint}</p>}
      {error && <p className="text-[11px] text-destructive">{error}</p>}
    </div>
  )
}
