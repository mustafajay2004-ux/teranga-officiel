import {
  Home,
  Compass,
  Calendar,
  MessageSquare,
  User,
  Bell,
  LayoutDashboard,
  ClipboardList,
  DollarSign,
  Star,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronRight,
} from "lucide-react"
import { useState } from "react"
import type { View, Space } from "../types"

type NavbarProps = {
  view: View
  navigate: (v: View) => void
  space: Space
  switchSpace: (s: Space) => void
}

export function Navbar({ view, navigate, space, switchSpace }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <button
          onClick={() => navigate("home")}
          className="flex items-center gap-2 flex-shrink-0"
        >
          <div className="w-8 h-8 bg-teal-700 rounded-lg flex items-center justify-center">
            <Compass className="w-4 h-4 text-white" />
          </div>
          <span className="font-display text-xl text-gray-900 hidden sm:block">
            Teranga
            <span className="text-teal-700"> Guide</span>
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          <button
            onClick={() => navigate("search")}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              view === "search"
                ? "bg-teal-50 text-teal-700"
                : "text-slate-600 hover:text-gray-900 hover:bg-slate-50"
            }`}
          >
            Explore
          </button>
          <button
            onClick={() => navigate("tourist-bookings")}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              view === "tourist-bookings"
                ? "bg-teal-50 text-teal-700"
                : "text-slate-600 hover:text-gray-900 hover:bg-slate-50"
            }`}
          >
            My Bookings
          </button>
        </nav>

        <div className="flex items-center gap-2 ml-auto">
          <div className="hidden sm:flex items-center bg-slate-100 rounded-full p-1 gap-1">
            {(["tourist", "guide", "admin"] as Space[]).map((s) => (
              <button
                key={s}
                onClick={() => switchSpace(s)}
                className={`px-3 py-1 rounded-full text-xs font-medium capitalize transition-all ${
                  space === s
                    ? "bg-teal-700 text-white shadow-sm"
                    : "text-slate-500 hover:text-gray-900"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <button
            onClick={() => navigate("notifications")}
            className="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors"
          >
            <Bell className="w-5 h-5 text-slate-600" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-teal-700 rounded-full" />
          </button>

          <div className="w-8 h-8 rounded-full bg-teal-700 flex items-center justify-center text-white text-sm font-medium flex-shrink-0">
            A
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-slate-600" />
            ) : (
              <Menu className="w-5 h-5 text-slate-600" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          <button
            onClick={() => { navigate("search"); setMobileMenuOpen(false) }}
            className="w-full text-left px-4 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Explore destinations
          </button>
          <button
            onClick={() => { navigate("tourist-bookings"); setMobileMenuOpen(false) }}
            className="w-full text-left px-4 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            My Bookings
          </button>
          <div className="pt-2 border-t border-slate-100 flex gap-2">
            {(["tourist", "guide", "admin"] as Space[]).map((s) => (
              <button
                key={s}
                onClick={() => { switchSpace(s); setMobileMenuOpen(false) }}
                className={`flex-1 py-2 rounded-xl text-xs font-medium capitalize transition-all ${
                  space === s
                    ? "bg-teal-700 text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

type MobileNavProps = {
  view: View
  navigate: (v: View) => void
}

export function MobileNav({ view, navigate }: MobileNavProps) {
  const tabs = [
    { id: "home" as View, label: "Home", Icon: Home },
    { id: "search" as View, label: "Explore", Icon: Compass },
    { id: "tourist-bookings" as View, label: "Bookings", Icon: Calendar },
    { id: "notifications" as View, label: "Messages", Icon: MessageSquare },
    { id: "guide-profile-edit" as View, label: "Profile", Icon: User },
  ]

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white border-t border-slate-200 flex items-stretch safe-area-bottom">
      {tabs.map(({ id, label, Icon }) => (
        <button
          key={id}
          onClick={() => navigate(id)}
          className={`flex-1 flex flex-col items-center justify-center gap-1 py-3 text-xs font-medium transition-colors ${
            view === id ? "text-teal-700" : "text-slate-400"
          }`}
        >
          <Icon className="w-5 h-5" />
          {label}
        </button>
      ))}
    </nav>
  )
}

type GuideSidebarItem = {
  id: View
  label: string
  Icon: React.FC<{ className?: string }>
  badge?: number
}

const guideNavItems: GuideSidebarItem[] = [
  { id: "guide-dashboard", label: "Overview", Icon: LayoutDashboard },
  { id: "guide-requests", label: "Requests", Icon: ClipboardList, badge: 2 },
  { id: "guide-calendar", label: "Calendar", Icon: Calendar },
  { id: "guide-earnings", label: "Earnings", Icon: DollarSign },
  { id: "guide-reviews", label: "Reviews", Icon: Star },
  { id: "guide-profile-edit", label: "My Profile", Icon: Settings },
]

type GuideLayoutProps = {
  children: React.ReactNode
  view: View
  navigate: (v: View) => void
  space: Space
  switchSpace: (s: Space) => void
}

export function GuideLayout({ children, view, navigate, space, switchSpace }: GuideLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="h-16 flex items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-teal-700 rounded-lg flex items-center justify-center">
              <Compass className="w-4 h-4 text-white" />
            </div>
            <span className="font-display text-xl text-gray-900">
              Teranga <span className="text-teal-700">Guide</span>
            </span>
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-teal-50 text-teal-700 border border-teal-200">
              Guide Portal
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center bg-slate-100 rounded-full p-1 gap-1">
              {(["tourist", "guide", "admin"] as Space[]).map((s) => (
                <button
                  key={s}
                  onClick={() => switchSpace(s)}
                  className={`px-3 py-1 rounded-full text-xs font-medium capitalize transition-all ${
                    space === s
                      ? "bg-teal-700 text-white shadow-sm"
                      : "text-slate-500 hover:text-gray-900"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <button
              onClick={() => navigate("notifications")}
              className="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors"
            >
              <Bell className="w-5 h-5 text-slate-600" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-teal-700 rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
              <img
                src="https://images.unsplash.com/photo-1764084052338-23a317e34ea1?w=100&h=100&fit=crop&auto=format"
                alt="Guide"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        <aside className="hidden md:flex flex-col w-60 bg-white border-r border-slate-200 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="p-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1764084052338-23a317e34ea1?w=100&h=100&fit=crop&auto=format"
                  alt="Guide"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">Mamadou Diop</p>
                <p className="text-xs text-slate-500">Verified Guide</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 p-3 space-y-0.5">
            {guideNavItems.map(({ id, label, Icon, badge }) => (
              <button
                key={id}
                onClick={() => navigate(id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group ${
                  view === id
                    ? "bg-teal-50 text-teal-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-gray-900"
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${view === id ? "text-teal-700" : "text-slate-400 group-hover:text-slate-600"}`}
                />
                <span className="flex-1 text-left">{label}</span>
                {badge && (
                  <span className="w-5 h-5 rounded-full bg-teal-700 text-white text-xs flex items-center justify-center font-semibold">
                    {badge}
                  </span>
                )}
                {view === id && <ChevronRight className="w-3 h-3 text-teal-600 opacity-60" />}
              </button>
            ))}
          </nav>

          <div className="p-3 border-t border-slate-100">
            <button
              onClick={() => switchSpace("tourist")}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Back to Tourist View
            </button>
          </div>
        </aside>

        <main className="flex-1 pb-20 md:pb-0 overflow-x-hidden">{children}</main>
      </div>

      <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white border-t border-slate-200 flex">
        {guideNavItems.slice(0, 5).map(({ id, label, Icon, badge }) => (
          <button
            key={id}
            onClick={() => navigate(id)}
            className={`flex-1 relative flex flex-col items-center justify-center gap-0.5 py-3 text-xs font-medium transition-colors ${
              view === id ? "text-teal-700" : "text-slate-400"
            }`}
          >
            <Icon className="w-5 h-5" />
            <span>{label}</span>
            {badge && (
              <span className="absolute top-2 right-3 w-4 h-4 rounded-full bg-teal-700 text-white text-[10px] flex items-center justify-center">
                {badge}
              </span>
            )}
          </button>
        ))}
      </nav>
    </div>
  )
}

type AdminLayoutProps = {
  children: React.ReactNode
  space: Space
  switchSpace: (s: Space) => void
  navigate: (v: View) => void
}

const adminNavItems = [
  { id: "admin" as View, label: "Dashboard", Icon: LayoutDashboard },
]

export function AdminLayout({ children, space, switchSpace, navigate }: AdminLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="sticky top-0 z-50 bg-gray-900 border-b border-gray-800 shadow-sm">
        <div className="h-16 flex items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
              <Compass className="w-4 h-4 text-white" />
            </div>
            <span className="font-display text-xl text-white">
              Teranga <span className="text-teal-400">Guide</span>
            </span>
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-teal-900 text-teal-300 border border-teal-800">
              Admin
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center bg-gray-800 rounded-full p-1 gap-1">
              {(["tourist", "guide", "admin"] as Space[]).map((s) => (
                <button
                  key={s}
                  onClick={() => switchSpace(s)}
                  className={`px-3 py-1 rounded-full text-xs font-medium capitalize transition-all ${
                    space === s
                      ? "bg-teal-600 text-white shadow-sm"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="w-8 h-8 rounded-full bg-teal-600 flex items-center justify-center text-white text-sm font-medium">
              A
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        <aside className="hidden md:flex flex-col w-60 bg-gray-900 sticky top-16 h-[calc(100vh-4rem)]">
          <nav className="flex-1 p-3 space-y-0.5">
            {[
              { id: "admin" as View, label: "Dashboard", Icon: LayoutDashboard },
              { id: "admin" as View, label: "Guide Verification", Icon: User },
              { id: "admin" as View, label: "Bookings", Icon: Calendar },
              { id: "admin" as View, label: "Users", Icon: User },
              { id: "admin" as View, label: "Payments", Icon: DollarSign },
              { id: "admin" as View, label: "Reviews", Icon: Star },
            ].map(({ id, label, Icon }, i) => (
              <button
                key={label}
                onClick={() => navigate(id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  i === 0
                    ? "bg-teal-700 text-white"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </nav>
          <div className="p-3 border-t border-gray-800">
            <button
              onClick={() => switchSpace("tourist")}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-500 hover:bg-gray-800 hover:text-gray-300 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Exit Admin
            </button>
          </div>
        </aside>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  )
}
