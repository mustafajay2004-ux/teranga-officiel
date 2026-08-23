import { useState } from "react"
import type { View, Space, Destination, Guide } from "./types"
import { destinations, guides } from "./data"
import { Navbar, MobileNav, GuideLayout, AdminLayout } from "./components/Layout"
import {
  HomePage,
  SearchPage,
  DestinationPage,
  GuideProfilePage,
  BookingPage,
  PaymentPage,
  ConfirmationPage,
  TouristBookingsPage,
  NotificationsPage,
  ReviewPage,
} from "./pages/TouristPages"
import {
  GuideDashboard,
  GuideRequests,
  GuideCalendar,
  GuideEarnings,
  GuideProfileEdit,
  GuideReviews,
} from "./pages/GuidePages"
import { AdminDashboard } from "./pages/AdminPage"

export default function App() {
  const [view, setView] = useState<View>("home")
  const [space, setSpace] = useState<Space>("tourist")
  const [selectedDestination, setSelectedDestination] = useState<Destination>(destinations[0])
  const [selectedGuide, setSelectedGuide] = useState<Guide>(guides[0])

  const navigate = (v: View) => {
    setView(v)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const switchSpace = (s: Space) => {
    setSpace(s)
    if (s === "tourist") navigate("home")
    else if (s === "guide") navigate("guide-dashboard")
    else if (s === "admin") navigate("admin")
  }

  const handleSelectDestination = (d: Destination) => {
    setSelectedDestination(d)
    navigate("destination")
  }

  const handleSelectGuide = (g: Guide) => {
    setSelectedGuide(g)
    navigate("guide-profile")
  }

  const handleBook = () => {
    navigate("booking")
  }

  const handleConfirmBooking = () => {
    navigate("payment")
  }

  const handlePay = () => {
    navigate("confirmation")
  }

  // ── Guide space ──────────────────────────────
  if (space === "guide") {
    const guideView = (
      <>
        {view === "guide-dashboard" && <GuideDashboard navigate={navigate} />}
        {view === "guide-requests" && <GuideRequests navigate={navigate} />}
        {view === "guide-calendar" && <GuideCalendar navigate={navigate} />}
        {view === "guide-earnings" && <GuideEarnings navigate={navigate} />}
        {view === "guide-profile-edit" && <GuideProfileEdit navigate={navigate} />}
        {view === "guide-reviews" && <GuideReviews navigate={navigate} />}
        {view === "notifications" && <NotificationsPage navigate={navigate} />}
        {![
          "guide-dashboard",
          "guide-requests",
          "guide-calendar",
          "guide-earnings",
          "guide-profile-edit",
          "guide-reviews",
          "notifications",
        ].includes(view) && <GuideDashboard navigate={navigate} />}
      </>
    )

    return (
      <GuideLayout view={view} navigate={navigate} space={space} switchSpace={switchSpace}>
        {guideView}
      </GuideLayout>
    )
  }

  // ── Admin space ──────────────────────────────
  if (space === "admin") {
    return (
      <AdminLayout space={space} switchSpace={switchSpace} navigate={navigate}>
        <AdminDashboard navigate={navigate} />
      </AdminLayout>
    )
  }

  // ── Tourist space ────────────────────────────
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar view={view} navigate={navigate} space={space} switchSpace={switchSpace} />

      <main className="pb-20 md:pb-0">
        {view === "home" && (
          <HomePage
            navigate={navigate}
            onSelectDestination={handleSelectDestination}
            onSelectGuide={handleSelectGuide}
          />
        )}

        {view === "search" && (
          <SearchPage
            navigate={navigate}
            onSelectDestination={handleSelectDestination}
            onSelectGuide={handleSelectGuide}
          />
        )}

        {view === "destination" && (
          <DestinationPage
            destination={selectedDestination}
            navigate={navigate}
            onSelectGuide={handleSelectGuide}
          />
        )}

        {view === "guide-profile" && (
          <GuideProfilePage guide={selectedGuide} navigate={navigate} onBook={handleBook} />
        )}

        {view === "booking" && (
          <BookingPage guide={selectedGuide} navigate={navigate} onConfirm={handleConfirmBooking} />
        )}

        {view === "payment" && (
          <PaymentPage guide={selectedGuide} navigate={navigate} onPay={handlePay} />
        )}

        {view === "confirmation" && (
          <ConfirmationPage guide={selectedGuide} navigate={navigate} />
        )}

        {view === "tourist-bookings" && <TouristBookingsPage navigate={navigate} />}

        {view === "notifications" && <NotificationsPage navigate={navigate} />}

        {view === "review" && <ReviewPage navigate={navigate} />}

        {/* Fallback for unmapped views */}
        {!["home", "search", "destination", "guide-profile", "booking", "payment", "confirmation", "tourist-bookings", "notifications", "review"].includes(view) && (
          <HomePage
            navigate={navigate}
            onSelectDestination={handleSelectDestination}
            onSelectGuide={handleSelectGuide}
          />
        )}
      </main>

      <MobileNav view={view} navigate={navigate} />
    </div>
  )
}
