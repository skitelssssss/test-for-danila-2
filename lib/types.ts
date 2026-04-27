// Mirrors the spec's shared/types/api.ts so the frontend can swap in a real
// REST backend later by replacing the data layer in lib/data.ts.

export interface ApiResponse<T> {
  data: T
  message?: string
  status: number
}

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  createdAt: string
}

export interface ProductVariant {
  id: string
  volume: string
  price: number
}

export interface Product {
  id: string
  slug: string
  name: string
  subtitle: string
  description: string
  ingredients: string
  usage: string
  price: number
  images: string[]
  category: ProductCategoryId
  rating: number
  reviewsCount: number
  inStock: boolean
  isBestseller?: boolean
  isNew?: boolean
  variants: ProductVariant[]
}

export type ProductCategoryId = "face" | "body" | "hair" | "rituals"

export interface Category {
  id: ProductCategoryId
  name: string
  description: string
  image: string
}

export interface Protocol {
  id: string
  title: string
  description: string
}

export interface CartItem {
  productId: string
  variantId: string
  quantity: number
  price: number
  // local-only display helpers (not part of API contract)
  _name: string
  _volume: string
  _image: string
  _slug: string
}

export interface Order {
  id: string
  number: string
  date: string
  status: "processing" | "shipped" | "delivered" | "cancelled"
  total: number
  itemsCount: number
}
