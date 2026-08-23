import { useState } from "react"
import {
  TrendingUp,
  Users,
  Star,
  CheckCircle,
  XCircle,
  Calendar,
  Clock,
  MapPin,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Plus,
  X,
  Check,
  Phone,
  Globe,
  Languages,
  Camera,
  Edit2,
} from "lucide-react"
import type { View } from "../types"
import { bookingRequests, reviews } from "../data"

// ─────────────────────────────────────────────
// GUIDE DASHBOARD
// ─────────────────────────────────────────────

export function GuideDashboard({ navigate }: { navigate: (v: View) => void }) {
  const [available, setAvailable] = useState(true)

  const stats = [
    { label: "Today's tours", value: "2", Icon: Calendar, color: "text-teal-700", bg: "bg-teal-50" },
    { label: "Upcoming bookings", value: "5", Icon: Clock, color: "text-sky-600", bg: "bg-sky-50" },
    { label: "Today's earnings", value: "50,000", sub: "FCFA", Icon: TrendingUp, color: "text-green-700", bg: "bg-green-50" },
    { label: "Your rating", value: "4.9", Icon: Star, color: "text-[#D4A72C]", bg: "bg-yellow-50" },
  ]

  const schedule = [
    {
      time: "10:00",
      tour: "Gorée Island Tour",
      guests: 2,
      status: "confirmed",
      tourists: "Sophie & Marc",
    },
    {
      time: "15:00",
      tour: "Gorée Island Tour",
      guests: 3,
      status: "confirmed",
      tourists: "Yuki Tanaka + 2",
    },
  ]

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div>
        <h1 className="font-display text-3xl text-gray-900">
          Good morning, <span className="text-teal-700">Mamadou.</span>
        </h1>
        <p className="text-slate-500 mt-1 text-sm">
          {new Date().toLocaleDateString("en-GB", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, sub, Icon, color, bg }) => (
          <div key={label} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center mb-3`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <div className="flex items-baseline gap-1">
              <p className="text-2xl font-bold text-gray-900">{value}</p>
              {sub && <p className="text-xs text-slate-500">{sub}</p>}
            </div>
            <p className="text-xs text-slate-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Availability toggle */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-gray-900 mb-1">Your availability</h2>
            <p className="text-sm text-slate-500">
              {available
                ? "You are visible to tourists and accepting bookings."
                : "You are hidden from tourist searches."}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={`text-sm font-semibold ${available ? "text-green-700" : "text-slate-400"}`}
            >
              {available ? "AVAILABLE" : "UNAVAILABLE"}
            </span>
            <button
              onClick={() => setAvailable(!available)}
              className={`w-14 h-8 rounded-full transition-all relative flex-shrink-0 ${
                available ? "bg-green-600" : "bg-slate-300"
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full bg-white shadow-sm absolute top-1 transition-all ${
                  available ? "left-7" : "left-1"
                }`}
              />
            </button>
          </div>
        </div>
        {!available && (
          <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-xl">
            <p className="text-xs text-amber-700">
              You are currently invisible to tourists. Toggle availability to start receiving bookings.
            </p>
          </div>
        )}
      </div>

      {/* Today's schedule */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-semibold text-gray-900">Today's schedule</h2>
          <button
            onClick={() => navigate("guide-calendar")}
            className="text-xs text-teal-700 font-medium hover:text-teal-800 flex items-center gap-1"
          >
            Full calendar <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        {schedule.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-sm text-slate-400">No tours scheduled for today.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {schedule.map((s, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-px h-3 bg-slate-200" />
                  <div className="w-3 h-3 rounded-full bg-teal-700 flex-shrink-0" />
                  <div className="w-px flex-1 bg-slate-200" />
                </div>
                <div className="flex-1 pb-4">
                  <div className="bg-teal-50 border border-teal-100 rounded-xl p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs font-semibold text-teal-600 mb-1">{s.time}</p>
                        <p className="font-semibold text-gray-900 text-sm">{s.tour}</p>
                        <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            {s.guests} guests · {s.tourists}
                          </span>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-teal-100 text-teal-700">
                        {s.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pending requests */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-semibold text-gray-900">
            Pending requests
            <span className="ml-2 inline-flex items-center justify-center w-5 h-5 rounded-full bg-teal-700 text-white text-xs font-bold">
              2
            </span>
          </h2>
          <button
            onClick={() => navigate("guide-requests")}
            className="text-xs text-teal-700 font-medium hover:text-teal-800 flex items-center gap-1"
          >
            View all <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        <div className="space-y-3">
          {bookingRequests
            .filter((r) => r.status === "pending")
            .slice(0, 2)
            .map((req) => (
              <div
                key={req.id}
                className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl"
              >
                <img
                  src={req.touristPhoto}
                  alt={req.touristName}
                  className="w-9 h-9 rounded-full object-cover bg-slate-100"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{req.touristName}</p>
                  <p className="text-xs text-slate-500">
                    {req.destination} · {req.date} · {req.people} guests
                  </p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button className="w-8 h-8 rounded-full bg-green-50 border border-green-200 flex items-center justify-center hover:bg-green-100 transition-colors">
                    <Check className="w-4 h-4 text-green-700" />
                  </button>
                  <button className="w-8 h-8 rounded-full bg-red-50 border border-red-200 flex items-center justify-center hover:bg-red-100 transition-colors">
                    <X className="w-4 h-4 text-red-700" />
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// GUIDE REQUESTS
// ─────────────────────────────────────────────

export function GuideRequests({ navigate }: { navigate: (v: View) => void }) {
  const [requests, setRequests] = useState(bookingRequests)

  const handleAction = (id: string, action: "accepted" | "declined") => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: action } : r)),
    )
  }

  const pending = requests.filter((r) => r.status === "pending")
  const handled = requests.filter((r) => r.status !== "pending")

  return (
    <div className="p-6 space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-gray-900">Booking requests</h1>
        {pending.length > 0 && (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-teal-700 text-white">
            {pending.length} pending
          </span>
        )}
      </div>

      {pending.length === 0 && handled.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <Calendar className="w-12 h-12 text-slate-200 mx-auto mb-4" />
          <p className="font-semibold text-gray-900 mb-1">No requests yet</p>
          <p className="text-sm text-slate-400">New booking requests will appear here.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {pending.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Awaiting response
              </p>
              <div className="space-y-4">
                {pending.map((req) => (
                  <div
                    key={req.id}
                    className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
                  >
                    <div className="p-5">
                      <div className="flex items-start gap-4">
                        <img
                          src={req.touristPhoto}
                          alt={req.touristName}
                          className="w-12 h-12 rounded-full object-cover bg-slate-100 flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-semibold text-gray-900">{req.touristName}</p>
                            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200 flex-shrink-0">
                              New request
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-3 text-sm">
                            {[
                              { label: "Destination", value: req.destination },
                              { label: "Date", value: req.date },
                              { label: "Time", value: req.time },
                              { label: "Guests", value: `${req.people} people` },
                              {
                                label: "Your earnings",
                                value: `${Math.round(req.price * 0.85).toLocaleString()} FCFA`,
                              },
                            ].map(({ label, value }) => (
                              <div key={label}>
                                <p className="text-xs text-slate-400">{label}</p>
                                <p className="font-medium text-gray-900">{value}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex border-t border-slate-100">
                      <button
                        onClick={() => handleAction(req.id, "declined")}
                        className="flex-1 py-3.5 text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors flex items-center justify-center gap-2 border-r border-slate-100"
                      >
                        <XCircle className="w-4 h-4" />
                        Decline
                      </button>
                      <button
                        onClick={() => handleAction(req.id, "accepted")}
                        className="flex-1 py-3.5 text-sm font-semibold text-teal-700 hover:bg-teal-50 transition-colors flex items-center justify-center gap-2"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Accept
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {handled.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Handled requests
              </p>
              <div className="space-y-3">
                {handled.map((req) => (
                  <div
                    key={req.id}
                    className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex items-center gap-4"
                  >
                    <img
                      src={req.touristPhoto}
                      alt={req.touristName}
                      className="w-10 h-10 rounded-full object-cover bg-slate-100"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">{req.touristName}</p>
                      <p className="text-xs text-slate-500">
                        {req.destination} · {req.date} · {req.people} guests
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
                        req.status === "accepted"
                          ? "bg-green-50 text-green-700 border-green-200"
                          : "bg-red-50 text-red-700 border-red-200"
                      }`}
                    >
                      {req.status === "accepted" ? "Accepted" : "Declined"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────
// GUIDE CALENDAR
// ─────────────────────────────────────────────

const eventColors = {
  booked: { bg: "bg-teal-600", text: "text-white", label: "Booked" },
  available: { bg: "bg-green-100", text: "text-green-800", label: "Available" },
  blocked: { bg: "bg-slate-300", text: "text-slate-700", label: "Blocked" },
}

type EventType = "booked" | "available" | "blocked"

const calendarEvents: Record<number, EventType> = {
  5: "booked",
  6: "booked",
  10: "blocked",
  12: "available",
  15: "booked",
  18: "available",
  20: "booked",
  22: "booked",
  25: "available",
  28: "blocked",
}

export function GuideCalendar({ navigate }: { navigate: (v: View) => void }) {
  const [month, setMonth] = useState(11) // December
  const [year] = useState(2025)
  const [view, setView] = useState<"month" | "week">("month")

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ]
  const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const startOffset = firstDay === 0 ? 6 : firstDay - 1

  return (
    <div className="p-6 max-w-3xl">
      <h1 className="font-display text-3xl text-gray-900 mb-6">Calendar</h1>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-100">
          <button
            onClick={() => setMonth((m) => Math.max(0, m - 1))}
            className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-slate-50 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-slate-600" />
          </button>
          <h2 className="font-semibold text-gray-900">
            {monthNames[month]} {year}
          </h2>
          <button
            onClick={() => setMonth((m) => Math.min(11, m + 1))}
            className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-slate-50 transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-slate-600" />
          </button>
        </div>

        {/* Day names */}
        <div className="grid grid-cols-7 border-b border-slate-100">
          {dayNames.map((d) => (
            <div
              key={d}
              className="text-center py-2 text-xs font-medium text-slate-400"
            >
              {d}
            </div>
          ))}
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7">
          {Array.from({ length: startOffset }).map((_, i) => (
            <div key={`empty-${i}`} className="h-16 border-b border-r border-slate-50" />
          ))}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1
            const event = calendarEvents[day]
            const isToday = day === 15
            return (
              <div
                key={day}
                className={`h-16 border-b border-r border-slate-50 p-1.5 flex flex-col ${
                  isToday ? "bg-teal-50" : ""
                }`}
              >
                <span
                  className={`text-xs font-semibold w-6 h-6 flex items-center justify-center rounded-full ${
                    isToday ? "bg-teal-700 text-white" : "text-slate-700"
                  }`}
                >
                  {day}
                </span>
                {event && (
                  <div
                    className={`mt-0.5 px-1 py-0.5 rounded text-[10px] font-medium truncate ${eventColors[event].bg} ${eventColors[event].text}`}
                  >
                    {eventColors[event].label}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Legend */}
        <div className="p-4 border-t border-slate-100 flex items-center gap-4">
          {Object.entries(eventColors).map(([key, { bg, label }]) => (
            <div key={key} className="flex items-center gap-1.5">
              <div className={`w-3 h-3 rounded ${bg}`} />
              <span className="text-xs text-slate-500">{label}</span>
            </div>
          ))}
          <button className="ml-auto flex items-center gap-1.5 text-xs font-medium text-teal-700 hover:text-teal-800 transition-colors">
            <Plus className="w-3.5 h-3.5" />
            Block dates
          </button>
        </div>
      </div>

      {/* Upcoming events list */}
      <div className="mt-6 bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <h2 className="font-semibold text-gray-900 mb-4">Upcoming bookings</h2>
        <div className="space-y-3">
          {[
            { date: "Dec 15", time: "10:00", tour: "Gorée Island Tour", guests: 2, status: "booked" as EventType },
            { date: "Dec 15", time: "15:00", tour: "Gorée Island Tour", guests: 3, status: "booked" as EventType },
            { date: "Dec 20", time: "09:00", tour: "Dakar City Tour", guests: 2, status: "booked" as EventType },
            { date: "Dec 22", time: "10:30", tour: "Gorée Island Tour", guests: 4, status: "booked" as EventType },
          ].map((event, i) => (
            <div
              key={i}
              className="flex items-center gap-4 p-3 rounded-xl border border-slate-200 hover:border-teal-200 transition-colors"
            >
              <div className="text-center min-w-[48px]">
                <p className="text-xs text-slate-400">{event.date.split(" ")[0]}</p>
                <p className="text-lg font-bold text-gray-900">{event.date.split(" ")[1]}</p>
              </div>
              <div className="w-px h-10 bg-slate-100" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{event.tour}</p>
                <p className="text-xs text-slate-500">
                  {event.time} · {event.guests} guests
                </p>
              </div>
              <div
                className={`w-2.5 h-2.5 rounded-full ${eventColors[event.status].bg}`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// GUIDE EARNINGS
// ─────────────────────────────────────────────

const earningsData = [
  { month: "Jul", value: 185000 },
  { month: "Aug", value: 220000 },
  { month: "Sep", value: 195000 },
  { month: "Oct", value: 310000 },
  { month: "Nov", value: 280000 },
  { month: "Dec", value: 165000 },
]

export function GuideEarnings({ navigate }: { navigate: (v: View) => void }) {
  const maxVal = Math.max(...earningsData.map((d) => d.value))

  return (
    <div className="p-6 space-y-6 max-w-3xl">
      <h1 className="font-display text-3xl text-gray-900">Earnings</h1>

      {/* Summary tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Today", value: "50,000", sub: "FCFA" },
          { label: "This week", value: "175,000", sub: "FCFA" },
          { label: "This month", value: "280,000", sub: "FCFA" },
          { label: "Total earned", value: "1.45M", sub: "FCFA" },
        ].map(({ label, value, sub }) => (
          <div key={label} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <p className="text-xs font-medium text-slate-500 mb-1">{label}</p>
            <p className="text-xl font-bold text-gray-900">
              {value}
              <span className="text-xs font-normal text-slate-500 ml-1">{sub}</span>
            </p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <h2 className="font-semibold text-gray-900 mb-6">Monthly revenue</h2>
        <div className="flex items-end gap-3 h-48">
          {earningsData.map(({ month, value }) => {
            const pct = (value / maxVal) * 100
            const isCurrent = month === "Dec"
            return (
              <div key={month} className="flex-1 flex flex-col items-center gap-2">
                <p className="text-[10px] text-slate-400 font-medium">
                  {Math.round(value / 1000)}k
                </p>
                <div className="w-full relative group">
                  <div
                    className={`w-full rounded-t-lg transition-all ${
                      isCurrent ? "bg-teal-700" : "bg-teal-100 group-hover:bg-teal-200"
                    }`}
                    style={{ height: `${pct * 1.6}px` }}
                  />
                </div>
                <p className={`text-xs font-medium ${isCurrent ? "text-teal-700" : "text-slate-400"}`}>
                  {month}
                </p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Commission breakdown */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <h2 className="font-semibold text-gray-900 mb-5">Payment breakdown</h2>
        <div className="space-y-3">
          {[
            { label: "Tour price (per booking)", value: "30,000 FCFA", highlight: false },
            {
              label: "Platform commission (15%)",
              value: "– 4,500 FCFA",
              highlight: false,
              color: "text-red-600",
            },
            { label: "Your net earnings", value: "25,500 FCFA", highlight: true, color: "text-teal-700" },
          ].map(({ label, value, highlight, color }) => (
            <div
              key={label}
              className={`flex items-center justify-between p-3 rounded-xl ${
                highlight ? "bg-teal-50 border border-teal-100" : "border-b border-slate-100"
              }`}
            >
              <span className={`text-sm ${highlight ? "font-semibold text-gray-900" : "text-slate-600"}`}>
                {label}
              </span>
              <span className={`text-sm font-bold ${color || "text-gray-900"}`}>{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent transactions */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <h2 className="font-semibold text-gray-900 mb-5">Recent transactions</h2>
        <div className="space-y-3">
          {[
            { name: "Yuki Tanaka", destination: "Gorée Island", date: "Dec 8", amount: "+25,500", pending: false },
            { name: "Emma Thompson", destination: "Gorée Island", date: "Dec 5", amount: "+25,500", pending: false },
            { name: "Carlos Mendez", destination: "Dakar City", date: "Dec 2", amount: "+21,250", pending: false },
            { name: "Sophie Martin", destination: "Gorée Island", date: "Nov 28", amount: "+25,500", pending: false },
          ].map((t, i) => (
            <div key={i} className="flex items-center gap-3 py-2 border-b border-slate-100 last:border-0">
              <div className="w-9 h-9 rounded-full bg-teal-50 flex items-center justify-center flex-shrink-0">
                <Users className="w-4 h-4 text-teal-700" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{t.name}</p>
                <p className="text-xs text-slate-400">{t.destination} · {t.date}</p>
              </div>
              <p className="text-sm font-bold text-green-700">{t.amount} FCFA</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// GUIDE PROFILE EDIT
// ─────────────────────────────────────────────

export function GuideProfileEdit({ navigate }: { navigate: (v: View) => void }) {
  const [bio, setBio] = useState(
    "I am a passionate historian and certified guide with 8 years exploring Senegal's most significant historic sites.",
  )
  const [price, setPrice] = useState("25000")
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="p-6 space-y-6 max-w-2xl">
      <h1 className="font-display text-3xl text-gray-900">My Profile</h1>

      {/* Photo */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Profile photo</h2>
        <div className="flex items-center gap-4">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1764084052338-23a317e34ea1?w=200&h=200&fit=crop&auto=format"
              alt="Guide"
              className="w-20 h-20 rounded-2xl object-cover"
            />
            <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-teal-700 rounded-full flex items-center justify-center border-2 border-white hover:bg-teal-800 transition-colors">
              <Camera className="w-3.5 h-3.5 text-white" />
            </button>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Mamadou Diop</p>
            <p className="text-xs text-slate-500">JPG, PNG or WEBP · Max 5MB</p>
            <button className="mt-2 text-xs text-teal-700 font-medium hover:text-teal-800 transition-colors">
              Upload new photo
            </button>
          </div>
        </div>
      </div>

      {/* Basic info */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
        <h2 className="font-semibold text-gray-900">Basic information</h2>
        {[
          { label: "First name", value: "Mamadou" },
          { label: "Last name", value: "Diop" },
        ].map(({ label, value }) => (
          <div key={label}>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">
              {label}
            </label>
            <input
              type="text"
              defaultValue={value}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-gray-900 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-all"
            />
          </div>
        ))}
        <div>
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">
            Bio
          </label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={4}
            className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-gray-900 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-all resize-none"
          />
          <p className="text-xs text-slate-400 mt-1">{bio.length}/500 characters</p>
        </div>
      </div>

      {/* Services */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
        <h2 className="font-semibold text-gray-900">Services</h2>
        <div>
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">
            Price per tour (FCFA)
          </label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-gray-900 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-all"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-3">
            Languages
          </label>
          <div className="flex flex-wrap gap-2">
            {["French", "English", "Wolof", "Spanish", "Arabic", "Portuguese"].map((lang) => {
              const selected = ["French", "English", "Wolof"].includes(lang)
              return (
                <button
                  key={lang}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    selected
                      ? "bg-teal-700 text-white border-teal-700"
                      : "bg-white text-slate-600 border-slate-200 hover:border-teal-300"
                  }`}
                >
                  {lang}
                </button>
              )
            })}
          </div>
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-3">
            Specialties
          </label>
          <div className="flex flex-wrap gap-2">
            {["History", "Culture", "Architecture", "Food", "Nature", "Photography", "Art"].map(
              (spec) => {
                const selected = ["History", "Culture", "Architecture"].includes(spec)
                return (
                  <button
                    key={spec}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                      selected
                        ? "bg-[#D4A72C] text-white border-[#D4A72C]"
                        : "bg-white text-slate-600 border-slate-200 hover:border-[#D4A72C]/50"
                    }`}
                  >
                    {spec}
                  </button>
                )
              },
            )}
          </div>
        </div>
      </div>

      {/* Verification */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Verification</h2>
        <div className="space-y-3">
          {[
            { label: "Identity verified", done: true, Icon: ShieldCheck },
            { label: "Phone verified", done: true, Icon: Phone },
            { label: "Professional information verified", done: true, Icon: Globe },
          ].map(({ label, done, Icon }) => (
            <div key={label} className="flex items-center gap-3 p-3 bg-green-50 rounded-xl border border-green-100">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
              <span className="text-sm font-medium text-green-800">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={handleSave}
        className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all ${
          saved
            ? "bg-green-600 text-white"
            : "bg-teal-700 hover:bg-teal-800 text-white shadow-sm hover:shadow"
        }`}
      >
        {saved ? "Saved!" : "Save changes"}
      </button>
    </div>
  )
}

// ─────────────────────────────────────────────
// GUIDE REVIEWS
// ─────────────────────────────────────────────

export function GuideReviews({ navigate }: { navigate: (v: View) => void }) {
  const avgRating = 4.9
  const totalReviews = 94

  const distribution = [
    { stars: 5, pct: 78 },
    { stars: 4, pct: 16 },
    { stars: 3, pct: 4 },
    { stars: 2, pct: 1 },
    { stars: 1, pct: 1 },
  ]

  return (
    <div className="p-6 space-y-6 max-w-3xl">
      <h1 className="font-display text-3xl text-gray-900">Reviews</h1>

      {/* Rating overview */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center gap-8">
          <div className="text-center">
            <p className="text-6xl font-bold text-gray-900">{avgRating}</p>
            <div className="flex justify-center gap-0.5 mt-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${i <= Math.round(avgRating) ? "text-[#D4A72C] fill-[#D4A72C]" : "text-slate-200 fill-slate-200"}`}
                />
              ))}
            </div>
            <p className="text-sm text-slate-500 mt-1">{totalReviews} reviews</p>
          </div>
          <div className="flex-1">
            {distribution.map(({ stars, pct }) => (
              <div key={stars} className="flex items-center gap-2 mb-1.5">
                <span className="text-xs text-slate-500 w-3">{stars}</span>
                <Star className="w-3 h-3 text-[#D4A72C] fill-[#D4A72C]" />
                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#D4A72C] rounded-full transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="text-xs text-slate-400 w-8">{pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews list */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5"
          >
            <div className="flex items-start gap-3 mb-3">
              <img
                src={review.touristPhoto}
                alt={review.touristName}
                className="w-10 h-10 rounded-full object-cover bg-slate-100"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-gray-900 text-sm">{review.touristName}</p>
                  <p className="text-xs text-slate-400">
                    {new Date(review.date).toLocaleDateString("en-GB", {
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i <= review.rating
                            ? "text-[#D4A72C] fill-[#D4A72C]"
                            : "text-slate-200 fill-slate-200"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-slate-400">{review.destination}</span>
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{review.comment}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
