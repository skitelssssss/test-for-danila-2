import { Suspense } from "react"
import { ProfileClient } from "@/components/profile/profile-client"

export const metadata = {
  title: "My Profile — Maison Botanique",
}

export default function ProfilePage() {
  return (
    <Suspense fallback={null}>
      <ProfileClient />
    </Suspense>
  )
}
