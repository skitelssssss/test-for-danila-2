"use client"

import Link from "next/link"
import { useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { ProductCard } from "@/components/product/product-card"
import { useAuthStore } from "@/lib/stores/auth-store"
import { MOCK_ORDERS, PRODUCTS } from "@/lib/data"
import { formatDate, formatPrice } from "@/lib/format"
import { profileSchema, type ProfileValues } from "@/lib/validation"

export function ProfileClient() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const tab = searchParams.get("tab") || "data"
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const updateUser = useAuthStore((s) => s.updateUser)
  const favorites = useAuthStore((s) => s.favorites)

  // Protected route
  useEffect(() => {
    if (!user) router.replace("/auth?redirect=/profile")
  }, [user, router])

  if (!user) return null

  const setTab = (t: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("tab", t)
    router.replace(`/profile?${params.toString()}`, { scroll: false })
  }

  const handleLogout = () => {
    logout()
    toast.success("Signed out")
    router.replace("/")
  }

  const favoriteProducts = PRODUCTS.filter((p) => favorites.includes(p.id))

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <header className="flex flex-col gap-4 border-b border-border pb-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] tracking-[0.24em] uppercase text-muted-foreground">
            My account
          </p>
          <h1 className="mt-3 font-serif text-4xl md:text-5xl text-primary">
            Bonjour, {user.firstName}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">{user.email}</p>
        </div>
        <Button
          variant="outline"
          onClick={handleLogout}
          className="h-11 w-fit rounded-none border-foreground/30 tracking-[0.14em] uppercase text-xs"
        >
          Sign out
        </Button>
      </header>

      <Tabs value={tab} onValueChange={setTab} className="mt-10">
        <TabsList className="flex w-full overflow-x-auto bg-transparent border-b border-border rounded-none p-0 h-auto gap-8 justify-start">
          <ProfileTab value="data">My data</ProfileTab>
          <ProfileTab value="orders">Orders</ProfileTab>
          <ProfileTab value="favorites">Favorites</ProfileTab>
          <ProfileTab value="settings">Settings</ProfileTab>
        </TabsList>

        <TabsContent value="data" className="pt-10">
          <DataTab user={user} onSave={(v) => {
            updateUser(v)
            toast.success("Profile updated")
          }} />
        </TabsContent>

        <TabsContent value="orders" className="pt-10">
          <OrdersTab />
        </TabsContent>

        <TabsContent value="favorites" className="pt-10">
          {favoriteProducts.length === 0 ? (
            <div className="border border-dashed border-border py-16 text-center">
              <p className="font-serif text-2xl text-primary">No favorites yet</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Save products you love to find them here.
              </p>
              <Button asChild className="mt-6 h-11 rounded-none tracking-[0.14em] uppercase text-xs">
                <Link href="/catalog">Discover the collection</Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
              {favoriteProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="settings" className="pt-10">
          <SettingsTab />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function ProfileTab({ value, children }: { value: string; children: React.ReactNode }) {
  return (
    <TabsTrigger
      value={value}
      className="rounded-none border-b-2 border-transparent bg-transparent px-0 pb-4 text-[11px] tracking-[0.16em] uppercase shadow-none data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent"
    >
      {children}
    </TabsTrigger>
  )
}

function DataTab({
  user,
  onSave,
}: {
  user: { firstName: string; lastName: string; email: string }
  onSave: (v: ProfileValues) => void
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty },
    reset,
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: user,
  })

  return (
    <form
      onSubmit={handleSubmit((v) => {
        onSave(v)
        reset(v)
      })}
      className="max-w-xl space-y-5"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <FieldRow label="First name" error={errors.firstName?.message}>
          <Input
            {...register("firstName")}
            className="h-12 rounded-none border-foreground/30"
          />
        </FieldRow>
        <FieldRow label="Last name" error={errors.lastName?.message}>
          <Input
            {...register("lastName")}
            className="h-12 rounded-none border-foreground/30"
          />
        </FieldRow>
      </div>
      <FieldRow label="Email" error={errors.email?.message}>
        <Input
          type="email"
          {...register("email")}
          className="h-12 rounded-none border-foreground/30"
        />
      </FieldRow>
      <Button
        type="submit"
        disabled={!isDirty || isSubmitting}
        className="h-12 rounded-none px-8 tracking-[0.14em] uppercase text-xs"
      >
        Save changes
      </Button>
    </form>
  )
}

function OrdersTab() {
  if (MOCK_ORDERS.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">No orders yet.</p>
    )
  }
  return (
    <div className="border border-border">
      <div className="hidden grid-cols-[1fr_1fr_1fr_1fr_auto] gap-4 border-b border-border bg-muted/40 px-6 py-4 text-[11px] tracking-[0.16em] uppercase text-muted-foreground md:grid">
        <span>Order</span>
        <span>Date</span>
        <span>Status</span>
        <span>Total</span>
        <span className="sr-only">Action</span>
      </div>
      <ul className="divide-y divide-border">
        {MOCK_ORDERS.map((o) => (
          <li
            key={o.id}
            className="flex flex-col gap-3 px-6 py-5 md:grid md:grid-cols-[1fr_1fr_1fr_1fr_auto] md:items-center md:gap-4"
          >
            <div>
              <p className="font-serif text-lg text-primary">{o.number}</p>
              <p className="text-xs text-muted-foreground md:hidden">{formatDate(o.date)}</p>
            </div>
            <p className="hidden text-sm text-muted-foreground md:block">{formatDate(o.date)}</p>
            <p>
              <StatusBadge status={o.status} />
            </p>
            <p className="text-sm">
              <span className="font-medium">{formatPrice(o.total)}</span>
              <span className="ml-2 text-muted-foreground text-xs">
                {o.itemsCount} {o.itemsCount === 1 ? "item" : "items"}
              </span>
            </p>
            <Button
              variant="outline"
              size="sm"
              className="h-9 w-fit rounded-none border-foreground/30 tracking-[0.14em] uppercase text-[10px]"
            >
              Re-order
            </Button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function StatusBadge({ status }: { status: "processing" | "shipped" | "delivered" | "cancelled" }) {
  const styles: Record<typeof status, string> = {
    processing: "bg-info-soft text-info-foreground",
    shipped: "bg-accent-soft text-accent-foreground",
    delivered: "bg-muted text-foreground",
    cancelled: "bg-destructive/10 text-destructive",
  }
  return (
    <span className={`inline-block px-2.5 py-1 text-[10px] tracking-[0.16em] uppercase ${styles[status]}`}>
      {status}
    </span>
  )
}

function SettingsTab() {
  return (
    <div className="max-w-xl space-y-6">
      <SettingRow
        title="Email newsletter"
        description="Seasonal rituals and limited editions, delivered with care."
        defaultChecked
      />
      <SettingRow
        title="Order notifications"
        description="Updates on shipping, delivery, and returns."
        defaultChecked
      />
      <SettingRow
        title="Personalised recommendations"
        description="Suggestions based on your skin profile and ritual history."
      />
    </div>
  )
}

function SettingRow({
  title,
  description,
  defaultChecked,
}: {
  title: string
  description: string
  defaultChecked?: boolean
}) {
  return (
    <div className="flex items-start justify-between gap-6 border-b border-border pb-6">
      <div>
        <p className="text-sm font-medium text-foreground">{title}</p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{description}</p>
      </div>
      <Switch defaultChecked={defaultChecked} />
    </div>
  )
}

function FieldRow({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label className="text-[11px] tracking-[0.16em] uppercase text-foreground">{label}</Label>
      {children}
      {error && <p className="text-[11px] text-destructive">{error}</p>}
    </div>
  )
}

