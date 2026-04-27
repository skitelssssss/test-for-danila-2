import { Suspense } from "react"
import { AuthClient } from "@/components/auth/auth-client"

export const metadata = {
  title: "Account — Maison Botanique",
}

export default function AuthPage() {
  return (
    <Suspense fallback={null}>
      <AuthClient />
    </Suspense>
  )
}
