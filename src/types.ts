export type Destination = {
  id: string
  name: string
  description: string
  image: string
  guidesCount: number
  priceFrom: number
  languages: string[]
  avgDuration: string
  region: string
}

export type Guide = {
  id: string
  name: string
  photo: string
  rating: number
  reviewCount: number
  tours: number
  languages: string[]
  specialties: string[]
  destinations: string[]
  price: number
  bio: string
  available: boolean
  busyUntil?: string
  verified: boolean
  distance?: string
  joinedYear: number
}

export type Booking = {
  id: string
  destinationId: string
  destinationName: string
  destinationImage: string
  guideId: string
  guideName: string
  guidePhoto: string
  date: string
  time: string
  duration: string
  people: number
  price: number
  status: "confirmed" | "in_progress" | "completed" | "cancelled"
  meetingPoint: string
}

export type Review = {
  id: string
  touristName: string
  touristPhoto: string
  rating: number
  comment: string
  date: string
  destination: string
}

export type BookingRequest = {
  id: string
  touristName: string
  touristPhoto: string
  destination: string
  date: string
  time: string
  people: number
  price: number
  status: "pending" | "accepted" | "declined"
}

export type View =
  | "home"
  | "search"
  | "destination"
  | "guide-profile"
  | "booking"
  | "payment"
  | "confirmation"
  | "tourist-bookings"
  | "tourist-booking-detail"
  | "notifications"
  | "review"
  | "guide-dashboard"
  | "guide-requests"
  | "guide-calendar"
  | "guide-earnings"
  | "guide-profile-edit"
  | "guide-reviews"
  | "admin"

export type Space = "tourist" | "guide" | "admin"
