import { useState } from "react"
import {
  Users,
  TrendingUp,
  CheckCircle,
  XCircle,
  Eye,
  ShieldCheck,
  Star,
  Calendar,
  DollarSign,
  AlertCircle,
  Clock,
  MapPin,
} from "lucide-react"
import type { View } from "../types"
import { guides } from "../data"

export function AdminDashboard({ navigate }: { navigate: (v: View) => void }) {
  const [guideActions, setGuideActions] = useState<Record<string, "approved" | "rejected" | null>>(
    {},
  )

  const handle = (id: string, action: "approved" | "rejected") => {
    setGuideActions((prev) => ({ ...prev, [id]: action }))
  }

  const pendingGuides = [
    {
      id: "pg1",
      name: "Oumar Thiaw",
      photo:
        "https://images.unsplash.com/photo-1758525589507-1d64a20415ac?w=100&h=100&fit=crop&auto=format",
      destination: "Saly",
      submitted: "Dec 10, 2025",
      languages: ["French", "English"],
    },
    {
      id: "pg2",
      name: "Aissatou Ba",
      photo:
        "https://images.unsplash.com/photo-1780733062101-3831bb673f22?w=100&h=100&fit=crop&auto=format",
      destination: "Casamance",
      submitted: "Dec 8, 2025",
      languages: ["French", "Diola", "English"],
    },
  ]

  return (
    <div className="p-6 space-y-8 max-w-5xl">
      <div>
        <h1 className="font-display text-3xl text-gray-900">Admin Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">Platform overview and guide management</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { label: "Total tourists", value: "1,240", Icon: Users, bg: "bg-sky-50", color: "text-sky-600" },
          { label: "Total guides", value: "73", Icon: ShieldCheck, bg: "bg-teal-50", color: "text-teal-700" },
          { label: "Active guides", value: "61", Icon: CheckCircle, bg: "bg-green-50", color: "text-green-700" },
          { label: "Bookings today", value: "18", Icon: Calendar, bg: "bg-purple-50", color: "text-purple-700" },
          { label: "Revenue (month)", value: "4.2M", Icon: TrendingUp, bg: "bg-amber-50", color: "text-amber-700" },
          { label: "Commission", value: "630k", Icon: DollarSign, bg: "bg-orange-50", color: "text-orange-700" },
        ].map(({ label, value, Icon, bg, color }) => (
          <div key={label} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
            <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center mb-3`}>
              <Icon className={`w-4 h-4 ${color}`} />
            </div>
            <p className="text-lg font-bold text-gray-900">{value}</p>
            <p className="text-xs text-slate-400 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Guide verification */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <div>
            <h2 className="font-semibold text-gray-900">Guide verification</h2>
            <p className="text-sm text-slate-500 mt-0.5">
              {pendingGuides.filter((g) => !guideActions[g.id]).length} applications pending review
            </p>
          </div>
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
            <AlertCircle className="w-3 h-3 mr-1" />
            Action required
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {pendingGuides.map((guide) => {
            const action = guideActions[guide.id]
            return (
              <div key={guide.id} className="p-5 flex items-center gap-4">
                <img
                  src={guide.photo}
                  alt={guide.name}
                  className="w-12 h-12 rounded-xl object-cover bg-slate-100 flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-sm">{guide.name}</p>
                  <div className="flex flex-wrap gap-2 mt-1 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {guide.destination}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Submitted {guide.submitted}
                    </span>
                    <span>{guide.languages.join(" · ")}</span>
                  </div>
                </div>

                {action ? (
                  <span
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
                      action === "approved"
                        ? "bg-green-50 text-green-700 border-green-200"
                        : "bg-red-50 text-red-700 border-red-200"
                    }`}
                  >
                    {action === "approved" ? "Approved" : "Rejected"}
                  </span>
                ) : (
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                      <Eye className="w-3.5 h-3.5" />
                      Review
                    </button>
                    <button
                      onClick={() => handle(guide.id, "rejected")}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-red-200 text-xs font-medium text-red-700 hover:bg-red-50 transition-colors"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      Reject
                    </button>
                    <button
                      onClick={() => handle(guide.id, "approved")}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-teal-700 text-xs font-medium text-white hover:bg-teal-800 transition-colors"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      Approve
                    </button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Active guides table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <h2 className="font-semibold text-gray-900">Active guides</h2>
          <button className="text-xs font-medium text-teal-700 hover:text-teal-800 transition-colors">
            View all
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100">
                {["Guide", "Destinations", "Tours", "Rating", "Status", "Actions"].map((h) => (
                  <th
                    key={h}
                    className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {guides.map((guide) => (
                <tr key={guide.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={guide.photo}
                        alt={guide.name}
                        className="w-9 h-9 rounded-full object-cover bg-slate-100"
                      />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{guide.name}</p>
                        <p className="text-xs text-slate-400">Since {guide.joinedYear}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-sm text-slate-600">{guide.destinations.slice(0, 2).join(", ")}</p>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-gray-900">{guide.tours}</p>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-[#D4A72C] fill-[#D4A72C]" />
                      <span className="text-sm font-semibold text-gray-900">{guide.rating}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${
                        guide.available
                          ? "bg-green-50 text-green-700 border-green-200"
                          : "bg-slate-100 text-slate-500 border-slate-200"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${guide.available ? "bg-green-500" : "bg-slate-400"}`}
                      />
                      {guide.available ? "Active" : "Busy"}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button className="text-xs text-teal-700 font-medium hover:text-teal-800 transition-colors">
                        View
                      </button>
                      <span className="text-slate-200">|</span>
                      <button className="text-xs text-red-600 font-medium hover:text-red-700 transition-colors">
                        Suspend
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent bookings */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <h2 className="font-semibold text-gray-900">Recent bookings</h2>
        </div>
        <div className="divide-y divide-slate-50">
          {[
            { tourist: "Sophie Martin", guide: "Mamadou Diop", destination: "Gorée Island", date: "Dec 15", amount: "25,000", status: "confirmed" },
            { tourist: "James Okafor", guide: "Fatou Ndiaye", destination: "Dakar City", date: "Dec 12", amount: "20,000", status: "completed" },
            { tourist: "Camille Bernard", guide: "Ibrahima Sarr", destination: "Lake Retba", date: "Dec 10", amount: "30,000", status: "completed" },
            { tourist: "Ahmed Hassan", guide: "Aminata Fall", destination: "Saint-Louis", date: "Dec 8", amount: "28,000", status: "confirmed" },
          ].map((b, i) => (
            <div key={i} className="px-5 py-3.5 flex items-center gap-4">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{b.tourist}</p>
                <p className="text-xs text-slate-400">{b.guide} · {b.destination}</p>
              </div>
              <p className="text-xs text-slate-500 flex-shrink-0">{b.date}</p>
              <p className="text-sm font-bold text-gray-900 flex-shrink-0">{b.amount} FCFA</p>
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-medium border flex-shrink-0 ${
                  b.status === "confirmed"
                    ? "bg-teal-50 text-teal-700 border-teal-200"
                    : "bg-green-50 text-green-700 border-green-200"
                }`}
              >
                {b.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
