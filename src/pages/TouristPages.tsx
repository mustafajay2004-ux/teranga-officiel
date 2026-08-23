import { useState } from "react"
import {
  Search,
  MapPin,
  Star,
  ShieldCheck,
  Globe,
  Clock,
  Users,
  ChevronRight,
  Calendar,
  CheckCircle,
  XCircle,
  ChevronLeft,
  Languages,
  MessageSquare,
  CreditCard,
  Wallet,
  Bell,
  Filter,
  SlidersHorizontal,
  Heart,
} from "lucide-react"
import type { View, Destination, Guide, Booking } from "../types"
import { destinations, guides, reviews, bookings as mockBookings } from "../data"

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`${size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4"} ${
            i <= Math.round(rating)
              ? "text-[#D4A72C] fill-[#D4A72C]"
              : "text-slate-200 fill-slate-200"
          }`}
        />
      ))}
    </div>
  )
}

function AvailabilityBadge({ available, busyUntil }: { available: boolean; busyUntil?: string }) {
  if (available) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200">
        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
        Available now
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200">
      <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
      {busyUntil ? `Busy until ${busyUntil}` : "Unavailable"}
    </span>
  )
}

function GuideCard({
  guide,
  onSelect,
}: {
  guide: Guide
  onSelect: (g: Guide) => void
}) {
  return (
    <div
      onClick={() => onSelect(guide)}
      className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 cursor-pointer hover:shadow-md hover:border-teal-200 transition-all group"
    >
      <div className="flex gap-4">
        <div className="relative flex-shrink-0">
          <img
            src={guide.photo}
            alt={guide.name}
            className="w-16 h-16 rounded-2xl object-cover bg-slate-100"
          />
          {guide.verified && (
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-teal-700 rounded-full flex items-center justify-center border-2 border-white">
              <ShieldCheck className="w-3 h-3 text-white" />
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-gray-900 group-hover:text-teal-700 transition-colors">
                {guide.name}
              </h3>
              {guide.verified && (
                <span className="inline-flex items-center gap-1 text-xs text-teal-600 font-medium">
                  <ShieldCheck className="w-3 h-3" />
                  Verified Guide
                </span>
              )}
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-sm font-bold text-gray-900">
                {guide.price.toLocaleString()} FCFA
              </p>
              <p className="text-xs text-slate-500">per tour</p>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-1.5">
            <div className="flex items-center gap-1">
              <StarRating rating={guide.rating} />
              <span className="text-xs font-semibold text-gray-900 ml-0.5">{guide.rating}</span>
              <span className="text-xs text-slate-400">({guide.reviewCount})</span>
            </div>
            <span className="text-xs text-slate-400">{guide.tours} tours</span>
          </div>

          <div className="flex flex-wrap gap-1.5 mt-2">
            {guide.languages.map((l) => (
              <span
                key={l}
                className="px-2 py-0.5 bg-slate-50 border border-slate-200 rounded-full text-xs text-slate-600"
              >
                {l}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 mt-1.5">
            {guide.specialties.map((s) => (
              <span
                key={s}
                className="px-2 py-0.5 bg-teal-50 border border-teal-100 rounded-full text-xs text-teal-700 font-medium"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
        <AvailabilityBadge available={guide.available} busyUntil={guide.busyUntil} />
        {guide.distance && (
          <span className="flex items-center gap-1 text-xs text-slate-500">
            <MapPin className="w-3 h-3" />
            {guide.distance}
          </span>
        )}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// HOME PAGE
// ─────────────────────────────────────────────

type HomeProps = {
  navigate: (v: View) => void
  onSelectDestination: (d: Destination) => void
  onSelectGuide: (g: Guide) => void
}

export function HomePage({ navigate, onSelectDestination, onSelectGuide }: HomeProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredDestinations = searchQuery
    ? destinations.filter(
        (d) =>
          d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.region.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : destinations

  return (
    <div>
      {/* HERO */}
      <div className="relative h-[88vh] min-h-[600px] max-h-[800px] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1773771795720-6c7b6626c4a5?w=1600&h=900&fit=crop&auto=format"
          alt="Senegal coast"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/60 via-gray-900/40 to-gray-900/70" />

        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium mb-6">
            <MapPin className="w-4 h-4 text-[#D4A72C]" />
            Senegal's premier guide marketplace
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl text-white leading-tight mb-4">
            Discover Senegal
            <br />
            <span className="text-[#D4A72C] italic">with a local guide.</span>
          </h1>
          <p className="text-white/80 text-lg sm:text-xl mb-8 max-w-xl mx-auto">
            Explore Senegal's history, culture, and hidden places with trusted local guides.
          </p>

          <div className="flex gap-2 bg-white rounded-2xl shadow-xl p-2 max-w-xl mx-auto">
            <div className="flex-1 flex items-center gap-3 pl-3">
              <Search className="w-5 h-5 text-slate-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Where do you want to go?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 text-gray-900 placeholder-slate-400 text-sm outline-none bg-transparent"
              />
            </div>
            <button
              onClick={() => navigate("search")}
              className="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold rounded-xl transition-colors flex-shrink-0"
            >
              Find a guide
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {["Gorée Island", "Dakar", "Lake Retba", "Saint-Louis", "Casamance"].map((d) => (
              <button
                key={d}
                onClick={() => {
                  const dest = destinations.find((dest) => dest.name === d)
                  if (dest) onSelectDestination(dest)
                }}
                className="px-3 py-1.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white text-sm rounded-full transition-colors"
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-6 text-white/70 text-sm">
          <div className="text-center">
            <p className="text-2xl font-bold text-white">73+</p>
            <p className="text-xs">Verified guides</p>
          </div>
          <div className="h-8 w-px bg-white/20" />
          <div className="text-center">
            <p className="text-2xl font-bold text-white">5</p>
            <p className="text-xs">Destinations</p>
          </div>
          <div className="h-8 w-px bg-white/20" />
          <div className="text-center">
            <p className="text-2xl font-bold text-white">4.9</p>
            <p className="text-xs">Avg rating</p>
          </div>
        </div>
      </div>

      {/* POPULAR DESTINATIONS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-sm font-medium text-teal-700 uppercase tracking-widest mb-1">
              Popular destinations
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-gray-900">
              Where will you go?
            </h2>
          </div>
          <button
            onClick={() => navigate("search")}
            className="hidden sm:flex items-center gap-1 text-sm font-medium text-teal-700 hover:text-teal-800 transition-colors"
          >
            View all <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {destinations.map((dest) => (
            <button
              key={dest.id}
              onClick={() => onSelectDestination(dest)}
              className="group rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all text-left"
            >
              <div className="relative h-52 bg-slate-100 overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-display text-xl text-white">{dest.name}</h3>
                  <div className="flex items-center gap-3 mt-1 text-white/80 text-xs">
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {dest.guidesCount} guides
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Avg {dest.avgDuration}
                    </span>
                  </div>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="px-2 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-gray-900">
                    From {dest.priceFrom.toLocaleString()} FCFA
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* FEATURED GUIDES */}
      <div className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-sm font-medium text-teal-700 uppercase tracking-widest mb-1">
                Featured guides
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-gray-900">
                Meet your local experts
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-5">
            {guides.map((guide) => (
              <GuideCard key={guide.id} guide={guide} onSelect={onSelectGuide} />
            ))}
          </div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-teal-700 uppercase tracking-widest mb-1">
            Simple by design
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-gray-900">How it works</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              step: "01",
              title: "Choose a destination",
              desc: "Browse Senegal's most iconic locations and hidden gems.",
              Icon: MapPin,
            },
            {
              step: "02",
              title: "Find your guide",
              desc: "Filter by language, specialty, rating, and availability.",
              Icon: Search,
            },
            {
              step: "03",
              title: "Book instantly",
              desc: "Pick a date, time, and number of guests in a few taps.",
              Icon: Calendar,
            },
            {
              step: "04",
              title: "Discover Senegal",
              desc: "Meet your guide and experience the real Senegal.",
              Icon: CheckCircle,
            },
          ].map(({ step, title, desc, Icon }) => (
            <div key={step} className="text-center">
              <div className="w-14 h-14 rounded-2xl bg-teal-50 border border-teal-100 flex items-center justify-center mx-auto mb-4">
                <Icon className="w-6 h-6 text-teal-700" />
              </div>
              <p className="text-xs font-bold text-teal-700 tracking-widest mb-1">{step}</p>
              <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* TRUST SECTION */}
      <div className="bg-teal-700 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              {
                Icon: ShieldCheck,
                title: "Verified guides",
                desc: "Every guide is identity-verified and professionally reviewed before joining.",
              },
              {
                Icon: Star,
                title: "Trusted reviews",
                desc: "Only tourists who completed a tour can leave a review. No fake ratings.",
              },
              {
                Icon: CreditCard,
                title: "Secure payment",
                desc: "Your payment is protected and released to guides only after your tour.",
              },
            ].map(({ Icon, title, desc }) => (
              <div key={title}>
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-white mb-2">{title}</h3>
                <p className="text-sm text-teal-100 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="h-16" />
    </div>
  )
}

// ─────────────────────────────────────────────
// SEARCH PAGE
// ─────────────────────────────────────────────

type SearchProps = {
  navigate: (v: View) => void
  onSelectDestination: (d: Destination) => void
  onSelectGuide: (g: Guide) => void
}

export function SearchPage({ navigate, onSelectDestination, onSelectGuide }: SearchProps) {
  const [query, setQuery] = useState("")
  const [filterOpen, setFilterOpen] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null)
  const [availableOnly, setAvailableOnly] = useState(false)
  const [maxPrice, setMaxPrice] = useState(40000)

  const filtered = guides.filter((g) => {
    if (availableOnly && !g.available) return false
    if (selectedLanguage && !g.languages.includes(selectedLanguage)) return false
    if (g.price > maxPrice) return false
    if (
      query &&
      !g.name.toLowerCase().includes(query.toLowerCase()) &&
      !g.specialties.some((s) => s.toLowerCase().includes(query.toLowerCase())) &&
      !g.destinations.some((d) => d.toLowerCase().includes(query.toLowerCase()))
    )
      return false
    return true
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex-1 flex items-center gap-3 bg-white border border-slate-200 rounded-xl px-4 py-3 shadow-sm">
          <Search className="w-5 h-5 text-slate-400 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search destinations, guides, specialties…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 text-sm text-gray-900 placeholder-slate-400 outline-none bg-transparent"
          />
        </div>
        <button
          onClick={() => setFilterOpen(!filterOpen)}
          className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-colors ${
            filterOpen
              ? "bg-teal-700 text-white border-teal-700"
              : "bg-white text-slate-700 border-slate-200 hover:border-teal-300"
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filters
        </button>
      </div>

      {filterOpen && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 mb-6 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-3">
              Language
            </label>
            <div className="flex flex-wrap gap-2">
              {["French", "English", "Wolof", "Spanish", "Arabic"].map((lang) => (
                <button
                  key={lang}
                  onClick={() =>
                    setSelectedLanguage(selectedLanguage === lang ? null : lang)
                  }
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    selectedLanguage === lang
                      ? "bg-teal-700 text-white border-teal-700"
                      : "bg-white text-slate-600 border-slate-200 hover:border-teal-300"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-3">
              Max price: {maxPrice.toLocaleString()} FCFA
            </label>
            <input
              type="range"
              min={10000}
              max={50000}
              step={1000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>10,000</span>
              <span>50,000</span>
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-3">
              Availability
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <div
                onClick={() => setAvailableOnly(!availableOnly)}
                className={`w-10 h-6 rounded-full transition-colors relative flex-shrink-0 cursor-pointer ${
                  availableOnly ? "bg-teal-700" : "bg-slate-200"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white shadow-sm absolute top-1 transition-all ${
                    availableOnly ? "left-5" : "left-1"
                  }`}
                />
              </div>
              <span className="text-sm font-medium text-gray-900">Available now only</span>
            </label>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-slate-500">
          <span className="font-semibold text-gray-900">{filtered.length}</span> guides found
        </p>
        {availableOnly && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Available now
          </span>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center mx-auto mb-4">
            <Search className="w-6 h-6 text-slate-300" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">No guides found</h3>
          <p className="text-sm text-slate-500">
            No guides are available for this time. Try adjusting your filters.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((guide) => (
            <GuideCard key={guide.id} guide={guide} onSelect={onSelectGuide} />
          ))}
        </div>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────
// DESTINATION PAGE
// ─────────────────────────────────────────────

type DestinationProps = {
  destination: Destination
  navigate: (v: View) => void
  onSelectGuide: (g: Guide) => void
}

export function DestinationPage({ destination, navigate, onSelectGuide }: DestinationProps) {
  const destGuides = guides.filter((g) =>
    g.destinations.some((d) => d.toLowerCase().includes(destination.name.toLowerCase().split(" ")[0])),
  )
  const allGuides = destGuides.length > 0 ? destGuides : guides

  return (
    <div>
      <div className="relative h-72 sm:h-96 overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/30 to-transparent" />
        <button
          onClick={() => navigate("home")}
          className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <div className="absolute bottom-6 left-6 right-6">
          <h1 className="font-display text-4xl sm:text-5xl text-white mb-2">
            {destination.name}
          </h1>
          <div className="flex flex-wrap gap-4 text-sm text-white/80">
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              Avg {destination.avgDuration}
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="w-4 h-4" />
              {destination.guidesCount} guides available
            </span>
            <span className="flex items-center gap-1.5">
              <Globe className="w-4 h-4" />
              {destination.languages.join(" · ")}
            </span>
            <span className="flex items-center gap-1.5">
              <CreditCard className="w-4 h-4" />
              From {destination.priceFrom.toLocaleString()} FCFA
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-8">
          <p className="text-slate-600 leading-relaxed">{destination.description}</p>
        </div>

        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-sm font-medium text-teal-700 uppercase tracking-widest mb-1">
              Available guides
            </p>
            <h2 className="font-display text-2xl sm:text-3xl text-gray-900">
              {allGuides.length} guides for {destination.name}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {allGuides.map((guide) => (
            <GuideCard key={guide.id} guide={guide} onSelect={onSelectGuide} />
          ))}
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// GUIDE PROFILE PAGE
// ─────────────────────────────────────────────

type GuideProfileProps = {
  guide: Guide
  navigate: (v: View) => void
  onBook: () => void
}

export function GuideProfilePage({ guide, navigate, onBook }: GuideProfileProps) {
  const [activeTab, setActiveTab] = useState<"about" | "reviews">("about")

  return (
    <div>
      {/* Hero header */}
      <div className="relative h-64 sm:h-80 overflow-hidden">
        <img
          src={guide.photo}
          alt={guide.name}
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/30 to-transparent" />
        <button
          onClick={() => navigate("destination")}
          className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors">
          <Heart className="w-5 h-5 text-white" />
        </button>
        <div className="absolute bottom-4 left-6">
          <div className="flex items-center gap-2 mb-1">
            {guide.verified && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-700 text-white text-xs font-medium">
                <ShieldCheck className="w-3 h-3" />
                Verified Guide
              </span>
            )}
            <AvailabilityBadge available={guide.available} busyUntil={guide.busyUntil} />
          </div>
          <h1 className="font-display text-3xl sm:text-4xl text-white">{guide.name}</h1>
          <div className="flex items-center gap-3 mt-1 text-white/80 text-sm">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-[#D4A72C] fill-[#D4A72C]" />
              <span className="font-bold text-white">{guide.rating}</span>
              <span className="opacity-70">({guide.reviewCount} reviews)</span>
            </div>
            <span>{guide.tours} tours completed</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex gap-8">
          {/* Main content */}
          <div className="flex-1 min-w-0">
            <div className="flex gap-2 mb-6 border-b border-slate-200">
              {(["about", "reviews"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-3 px-1 text-sm font-medium capitalize border-b-2 transition-colors -mb-px ${
                    activeTab === tab
                      ? "border-teal-700 text-teal-700"
                      : "border-transparent text-slate-500 hover:text-gray-900"
                  }`}
                >
                  {tab === "reviews" ? `Reviews (${guide.reviewCount})` : "About"}
                </button>
              ))}
            </div>

            {activeTab === "about" && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                  <h3 className="font-semibold text-gray-900 mb-3">About me</h3>
                  <p className="text-slate-600 leading-relaxed">{guide.bio}</p>
                  <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">
                        Member since
                      </p>
                      <p className="font-medium text-gray-900">{guide.joinedYear}</p>
                    </div>
                    <div>
                      <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">
                        Tours completed
                      </p>
                      <p className="font-medium text-gray-900">{guide.tours}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Languages className="w-5 h-5 text-teal-700" />
                    <h3 className="font-semibold text-gray-900">Languages</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {guide.languages.map((l) => (
                      <span
                        key={l}
                        className="px-3 py-1.5 bg-teal-50 border border-teal-100 rounded-full text-sm font-medium text-teal-700"
                      >
                        {l}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Star className="w-5 h-5 text-teal-700" />
                    <h3 className="font-semibold text-gray-900">Specialties</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {guide.specialties.map((s) => (
                      <span
                        key={s}
                        className="px-3 py-1.5 bg-[#D4A72C]/10 border border-[#D4A72C]/20 rounded-full text-sm font-medium text-[#8B6914]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="w-5 h-5 text-teal-700" />
                    <h3 className="font-semibold text-gray-900">Destinations covered</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {guide.destinations.map((d) => (
                      <span
                        key={d}
                        className="px-3 py-1.5 bg-sky-50 border border-sky-100 rounded-full text-sm font-medium text-sky-700"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-4">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <p className="text-5xl font-bold text-gray-900">{guide.rating}</p>
                      <StarRating rating={guide.rating} size="md" />
                      <p className="text-xs text-slate-500 mt-1">{guide.reviewCount} reviews</p>
                    </div>
                    <div className="flex-1">
                      {[5, 4, 3, 2, 1].map((stars) => {
                        const pct = stars === 5 ? 78 : stars === 4 ? 16 : stars === 3 ? 4 : stars === 2 ? 1 : 1
                        return (
                          <div key={stars} className="flex items-center gap-2 mb-1">
                            <span className="text-xs text-slate-500 w-3">{stars}</span>
                            <Star className="w-3 h-3 text-[#D4A72C] fill-[#D4A72C]" />
                            <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-[#D4A72C] rounded-full"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <span className="text-xs text-slate-400 w-7">{pct}%</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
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
                          <StarRating rating={review.rating} />
                          <span className="text-xs text-slate-400">{review.destination}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{review.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sticky booking panel (desktop) */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-24 bg-white rounded-2xl border border-slate-200 shadow-md p-6">
              <div className="flex items-center justify-between mb-1">
                <p className="text-2xl font-bold text-gray-900">
                  {guide.price.toLocaleString()} FCFA
                </p>
                <StarRating rating={guide.rating} />
              </div>
              <p className="text-sm text-slate-500 mb-5">per tour · platform fee included</p>

              <div className="space-y-3 mb-5">
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <div>
                    <p className="text-xs text-slate-400">Duration</p>
                    <p className="text-sm font-medium text-gray-900">
                      {guide.specialties.includes("Nature") ? "5-6 hours" : "3-4 hours"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <Globe className="w-4 h-4 text-slate-400" />
                  <div>
                    <p className="text-xs text-slate-400">Languages</p>
                    <p className="text-sm font-medium text-gray-900">
                      {guide.languages.slice(0, 2).join(", ")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-5">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                  Next available
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {["Dec 15", "Dec 16", "Dec 18"].map((d) => (
                    <button
                      key={d}
                      className="py-2 rounded-xl border border-teal-200 text-xs font-medium text-teal-700 hover:bg-teal-50 transition-colors"
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <AvailabilityBadge available={guide.available} busyUntil={guide.busyUntil} />

              <button
                onClick={onBook}
                disabled={!guide.available}
                className={`w-full mt-4 py-3 rounded-xl font-semibold text-sm transition-all ${
                  guide.available
                    ? "bg-teal-700 hover:bg-teal-800 text-white shadow-sm hover:shadow"
                    : "bg-slate-100 text-slate-400 cursor-not-allowed"
                }`}
              >
                {guide.available ? "Book this guide" : "Currently unavailable"}
              </button>

              <button className="w-full mt-2 py-3 rounded-xl font-semibold text-sm text-teal-700 border border-teal-200 hover:bg-teal-50 transition-colors flex items-center justify-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Message guide
              </button>
            </div>
          </div>
        </div>

        {/* Mobile booking bar */}
        <div className="lg:hidden fixed bottom-20 inset-x-0 z-40 px-4 pb-2">
          <button
            onClick={onBook}
            disabled={!guide.available}
            className={`w-full py-4 rounded-2xl font-semibold text-sm shadow-lg transition-all ${
              guide.available
                ? "bg-teal-700 text-white"
                : "bg-slate-200 text-slate-400 cursor-not-allowed"
            }`}
          >
            {guide.available
              ? `Book · ${guide.price.toLocaleString()} FCFA`
              : "Currently unavailable"}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// BOOKING FLOW
// ─────────────────────────────────────────────

const TIMES = ["08:00", "09:00", "10:30", "13:00", "14:30", "16:00"]

type BookingProps = {
  guide: Guide
  navigate: (v: View) => void
  onConfirm: () => void
}

export function BookingPage({ guide, navigate, onConfirm }: BookingProps) {
  const [step, setStep] = useState(1)
  const [selectedDate, setSelectedDate] = useState<number | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [people, setPeople] = useState(2)

  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() + i + 1)
    return d
  })

  const formatDate = (d: Date) =>
    d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <button
        onClick={() => (step > 1 ? setStep(step - 1) : navigate("guide-profile"))}
        className="flex items-center gap-2 text-sm text-slate-500 hover:text-gray-900 mb-6 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        {step > 1 ? "Back" : "Back to profile"}
      </button>

      {/* Progress */}
      <div className="flex items-center gap-2 mb-8">
        {["Date", "Time", "Guests", "Review"].map((label, i) => (
          <div key={label} className="flex items-center gap-2 flex-1">
            <div className="flex items-center gap-2">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  i + 1 < step
                    ? "bg-teal-700 text-white"
                    : i + 1 === step
                      ? "bg-teal-700 text-white ring-4 ring-teal-100"
                      : "bg-slate-100 text-slate-400"
                }`}
              >
                {i + 1 < step ? <CheckCircle className="w-4 h-4" /> : i + 1}
              </div>
              <span
                className={`text-xs font-medium hidden sm:block ${
                  i + 1 === step ? "text-teal-700" : i + 1 < step ? "text-slate-500" : "text-slate-300"
                }`}
              >
                {label}
              </span>
            </div>
            {i < 3 && <div className={`flex-1 h-px ${i + 1 < step ? "bg-teal-300" : "bg-slate-200"}`} />}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        {/* Guide summary */}
        <div className="flex items-center gap-3 pb-5 mb-5 border-b border-slate-100">
          <img
            src={guide.photo}
            alt={guide.name}
            className="w-12 h-12 rounded-xl object-cover bg-slate-100"
          />
          <div>
            <p className="font-semibold text-gray-900 text-sm">{guide.name}</p>
            <div className="flex items-center gap-1 mt-0.5">
              <Star className="w-3.5 h-3.5 text-[#D4A72C] fill-[#D4A72C]" />
              <span className="text-xs font-medium text-gray-900">{guide.rating}</span>
              <span className="text-xs text-slate-400">· {guide.price.toLocaleString()} FCFA</span>
            </div>
          </div>
        </div>

        {step === 1 && (
          <div>
            <h2 className="font-display text-2xl text-gray-900 mb-5">Choose a date</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {days.map((d, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedDate(i)}
                  className={`py-3 px-4 rounded-xl border text-left transition-all ${
                    selectedDate === i
                      ? "bg-teal-700 border-teal-700 text-white"
                      : "border-slate-200 text-gray-900 hover:border-teal-300 hover:bg-teal-50"
                  }`}
                >
                  <p className="text-xs font-medium opacity-70">{d.toLocaleDateString("en-GB", { weekday: "short" })}</p>
                  <p className="text-sm font-bold">
                    {d.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                  </p>
                </button>
              ))}
            </div>
            <button
              disabled={selectedDate === null}
              onClick={() => setStep(2)}
              className={`w-full mt-6 py-3 rounded-xl font-semibold text-sm transition-all ${
                selectedDate !== null
                  ? "bg-teal-700 hover:bg-teal-800 text-white"
                  : "bg-slate-100 text-slate-400 cursor-not-allowed"
              }`}
            >
              Continue
            </button>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="font-display text-2xl text-gray-900 mb-5">Choose a time</h2>
            <div className="grid grid-cols-3 gap-3">
              {TIMES.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`py-3 rounded-xl border font-medium text-sm transition-all ${
                    selectedTime === time
                      ? "bg-teal-700 border-teal-700 text-white"
                      : "border-slate-200 text-gray-900 hover:border-teal-300 hover:bg-teal-50"
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-400 mt-3 flex items-center gap-1">
              <CheckCircle className="w-3 h-3 text-green-500" />
              All times shown are confirmed as available
            </p>
            <button
              disabled={selectedTime === null}
              onClick={() => setStep(3)}
              className={`w-full mt-6 py-3 rounded-xl font-semibold text-sm transition-all ${
                selectedTime !== null
                  ? "bg-teal-700 hover:bg-teal-800 text-white"
                  : "bg-slate-100 text-slate-400 cursor-not-allowed"
              }`}
            >
              Continue
            </button>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="font-display text-2xl text-gray-900 mb-5">Number of guests</h2>
            <div className="grid grid-cols-5 gap-3">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => setPeople(n)}
                  className={`py-4 rounded-xl border font-semibold text-lg transition-all ${
                    people === n
                      ? "bg-teal-700 border-teal-700 text-white"
                      : "border-slate-200 text-gray-900 hover:border-teal-300 hover:bg-teal-50"
                  }`}
                >
                  {n === 5 ? "5+" : n}
                </button>
              ))}
            </div>
            <button
              onClick={() => setStep(4)}
              className="w-full mt-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm transition-colors"
            >
              Continue
            </button>
          </div>
        )}

        {step === 4 && selectedDate !== null && selectedTime && (
          <div>
            <h2 className="font-display text-2xl text-gray-900 mb-5">Booking summary</h2>
            <div className="space-y-3 mb-6">
              {[
                { label: "Guide", value: guide.name },
                { label: "Destination", value: guide.destinations[0] },
                {
                  label: "Date",
                  value: formatDate(days[selectedDate]),
                },
                { label: "Time", value: selectedTime },
                {
                  label: "Duration",
                  value: guide.specialties.includes("Nature") ? "5-6 hours" : "3-4 hours",
                },
                { label: "Guests", value: `${people} ${people === 1 ? "person" : "people"}` },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-sm text-slate-500">{label}</span>
                  <span className="text-sm font-medium text-gray-900">{value}</span>
                </div>
              ))}
            </div>

            <div className="bg-slate-50 rounded-xl p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Tour price</span>
                <span className="font-medium text-gray-900">{guide.price.toLocaleString()} FCFA</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Platform fee</span>
                <span className="font-medium text-green-600">Included</span>
              </div>
              <div className="flex justify-between font-bold text-base border-t border-slate-200 pt-2 mt-2">
                <span className="text-gray-900">Total</span>
                <span className="text-teal-700">{guide.price.toLocaleString()} FCFA</span>
              </div>
            </div>

            <button
              onClick={onConfirm}
              className="w-full mt-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm transition-colors"
            >
              Continue to payment
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// PAYMENT PAGE
// ─────────────────────────────────────────────

type PaymentProps = {
  guide: Guide
  navigate: (v: View) => void
  onPay: () => void
}

export function PaymentPage({ guide, navigate, onPay }: PaymentProps) {
  const [method, setMethod] = useState<"mobile" | "card" | null>("mobile")

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <button
        onClick={() => navigate("booking")}
        className="flex items-center gap-2 text-sm text-slate-500 hover:text-gray-900 mb-6 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        Back to booking
      </button>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-4">
        <div className="flex items-center gap-2 mb-6 pb-5 border-b border-slate-100">
          <ShieldCheck className="w-5 h-5 text-teal-700" />
          <p className="text-sm font-semibold text-gray-900">Secure payment</p>
          <span className="ml-auto text-xs text-slate-400">256-bit SSL encryption</span>
        </div>

        <div className="bg-slate-50 rounded-xl p-4 mb-6">
          <div className="flex items-center gap-3">
            <img
              src={guide.photo}
              alt={guide.name}
              className="w-10 h-10 rounded-xl object-cover"
            />
            <div>
              <p className="text-sm font-semibold text-gray-900">{guide.name}</p>
              <p className="text-xs text-slate-500">{guide.destinations[0]} · Dec 15 · 09:00</p>
            </div>
            <p className="ml-auto font-bold text-gray-900">{guide.price.toLocaleString()} FCFA</p>
          </div>
        </div>

        <h2 className="font-display text-2xl text-gray-900 mb-4">Payment method</h2>
        <div className="space-y-3 mb-6">
          {[
            { id: "mobile" as const, label: "Mobile Money", sub: "Wave, Orange Money, Free Money", Icon: Wallet },
            { id: "card" as const, label: "Bank card", sub: "Visa, Mastercard", Icon: CreditCard },
          ].map(({ id, label, sub, Icon }) => (
            <button
              key={id}
              onClick={() => setMethod(id)}
              className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all text-left ${
                method === id
                  ? "border-teal-700 bg-teal-50 ring-1 ring-teal-200"
                  : "border-slate-200 hover:border-teal-200"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  method === id ? "bg-teal-100" : "bg-slate-100"
                }`}
              >
                <Icon
                  className={`w-5 h-5 ${method === id ? "text-teal-700" : "text-slate-500"}`}
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">{label}</p>
                <p className="text-xs text-slate-400">{sub}</p>
              </div>
              <div
                className={`ml-auto w-4 h-4 rounded-full border-2 transition-all ${
                  method === id ? "border-teal-700 bg-teal-700" : "border-slate-300"
                }`}
              />
            </button>
          ))}
        </div>

        {method === "mobile" && (
          <div className="mb-6">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">
              Phone number
            </label>
            <input
              type="tel"
              placeholder="+221 7X XXX XX XX"
              className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-gray-900 placeholder-slate-400 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-all"
            />
          </div>
        )}

        {method === "card" && (
          <div className="mb-6 space-y-3">
            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">
                Card number
              </label>
              <input
                type="text"
                placeholder="1234 5678 9012 3456"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-gray-900 placeholder-slate-400 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-all"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">
                  Expiry
                </label>
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-gray-900 placeholder-slate-400 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-all"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">
                  CVV
                </label>
                <input
                  type="text"
                  placeholder="XXX"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-gray-900 placeholder-slate-400 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-all"
                />
              </div>
            </div>
          </div>
        )}

        <div className="bg-slate-50 rounded-xl p-4 space-y-2 mb-6">
          <div className="flex justify-between text-sm">
            <span className="text-slate-600">Tour price</span>
            <span className="font-medium">{guide.price.toLocaleString()} FCFA</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-600">Platform fee</span>
            <span className="font-medium text-green-600">Included</span>
          </div>
          <div className="flex justify-between font-bold border-t border-slate-200 pt-2 mt-2">
            <span>Total</span>
            <span className="text-teal-700">{guide.price.toLocaleString()} FCFA</span>
          </div>
        </div>

        <button
          onClick={onPay}
          className="w-full py-4 bg-teal-700 hover:bg-teal-800 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm hover:shadow"
        >
          <ShieldCheck className="w-4 h-4" />
          Pay {guide.price.toLocaleString()} FCFA securely
        </button>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// CONFIRMATION PAGE
// ─────────────────────────────────────────────

export function ConfirmationPage({ guide, navigate }: { guide: Guide; navigate: (v: View) => void }) {
  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 py-16 text-center">
      <div className="w-20 h-20 rounded-full bg-teal-50 flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="w-10 h-10 text-teal-700" />
      </div>
      <h1 className="font-display text-3xl sm:text-4xl text-gray-900 mb-3">
        Your tour is confirmed.
      </h1>
      <p className="text-slate-500 mb-8">
        A confirmation has been sent. You'll receive a reminder 24 hours before your tour.
      </p>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 text-left mb-8">
        <div className="flex items-center gap-3 mb-5 pb-5 border-b border-slate-100">
          <img
            src={guide.photo}
            alt={guide.name}
            className="w-12 h-12 rounded-xl object-cover"
          />
          <div>
            <p className="font-semibold text-gray-900">{guide.name}</p>
            <div className="flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-teal-700" />
              <span className="text-xs text-teal-600">Verified Guide</span>
            </div>
          </div>
          <div className="ml-auto">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200">
              Confirmed
            </span>
          </div>
        </div>

        <div className="space-y-3">
          {[
            { label: "Destination", value: guide.destinations[0] },
            { label: "Date", value: "Monday, 15 December 2025" },
            { label: "Time", value: "09:00" },
            { label: "Duration", value: "3 hours" },
            { label: "Meeting point", value: "Dakar Ferry Terminal — Gate 3" },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between">
              <span className="text-sm text-slate-500">{label}</span>
              <span className="text-sm font-medium text-gray-900 text-right max-w-[60%]">{value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => navigate("tourist-bookings")}
          className="flex-1 py-3 bg-teal-700 hover:bg-teal-800 text-white font-semibold rounded-xl transition-colors"
        >
          View booking
        </button>
        <button
          onClick={() => navigate("home")}
          className="flex-1 py-3 border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-colors"
        >
          Back to home
        </button>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// TOURIST BOOKINGS PAGE
// ─────────────────────────────────────────────

export function TouristBookingsPage({ navigate }: { navigate: (v: View) => void }) {
  const [tab, setTab] = useState<"upcoming" | "completed" | "cancelled">("upcoming")

  const filtered = mockBookings.filter((b) => {
    if (tab === "upcoming") return b.status === "confirmed" || b.status === "in_progress"
    if (tab === "completed") return b.status === "completed"
    if (tab === "cancelled") return b.status === "cancelled"
    return true
  })

  const statusConfig = {
    confirmed: { label: "Confirmed", classes: "bg-teal-50 text-teal-700 border-teal-200" },
    in_progress: { label: "In progress", classes: "bg-sky-50 text-sky-700 border-sky-200" },
    completed: { label: "Completed", classes: "bg-green-50 text-green-700 border-green-200" },
    cancelled: { label: "Cancelled", classes: "bg-red-50 text-red-700 border-red-200" },
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="font-display text-3xl text-gray-900 mb-6">My Bookings</h1>

      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl mb-6">
        {(["upcoming", "completed", "cancelled"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
              tab === t ? "bg-white text-gray-900 shadow-sm" : "text-slate-500 hover:text-gray-900"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-6 h-6 text-slate-300" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">No bookings yet</h3>
          <p className="text-sm text-slate-500 mb-4">Start exploring Senegal with a local guide.</p>
          <button
            onClick={() => navigate("home")}
            className="px-4 py-2 bg-teal-700 text-white text-sm font-medium rounded-xl hover:bg-teal-800 transition-colors"
          >
            Find a guide
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((booking) => {
            const sc = statusConfig[booking.status]
            return (
              <div
                key={booking.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="relative h-24 overflow-hidden">
                  <img
                    src={booking.destinationImage}
                    alt={booking.destinationName}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-900/50 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <h3 className="text-white font-display text-lg">{booking.destinationName}</h3>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${sc.classes}`}>
                      {sc.label}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <img
                      src={booking.guidePhoto}
                      alt={booking.guideName}
                      className="w-9 h-9 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{booking.guideName}</p>
                      <p className="text-xs text-slate-400">Verified Guide</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    {[
                      { Icon: Calendar, value: new Date(booking.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) },
                      { Icon: Clock, value: booking.time },
                      { Icon: Users, value: `${booking.people} guests` },
                      { Icon: CreditCard, value: `${booking.price.toLocaleString()} FCFA` },
                    ].map(({ Icon, value }, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-slate-600">
                        <Icon className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                        {value}
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2 mt-4 pt-4 border-t border-slate-100">
                    <button className="flex-1 py-2 border border-teal-200 text-teal-700 text-xs font-semibold rounded-xl hover:bg-teal-50 transition-colors">
                      View details
                    </button>
                    {booking.status === "confirmed" && (
                      <button className="flex-1 py-2 border border-slate-200 text-slate-600 text-xs font-semibold rounded-xl hover:bg-slate-50 transition-colors flex items-center justify-center gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5" />
                        Message guide
                      </button>
                    )}
                    {booking.status === "completed" && (
                      <button
                        onClick={() => navigate("review")}
                        className="flex-1 py-2 bg-[#D4A72C] text-white text-xs font-semibold rounded-xl hover:bg-[#b8901e] transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Star className="w-3.5 h-3.5" />
                        Leave review
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────
// NOTIFICATIONS PAGE
// ─────────────────────────────────────────────

const notifications = [
  {
    id: 1,
    type: "booking_confirmed",
    title: "Booking confirmed",
    message: "Your Gorée Island tour with Mamadou Diop is confirmed for Dec 15 at 09:00.",
    time: "2 hours ago",
    read: false,
    Icon: CheckCircle,
    color: "text-teal-700",
    bg: "bg-teal-50",
  },
  {
    id: 2,
    type: "payment_success",
    title: "Payment successful",
    message: "25,000 FCFA paid for your tour on December 15. Your guide has been notified.",
    time: "2 hours ago",
    read: false,
    Icon: CreditCard,
    color: "text-green-700",
    bg: "bg-green-50",
  },
  {
    id: 3,
    type: "upcoming",
    title: "Upcoming tour",
    message: "Reminder: Your tour with Mamadou Diop starts in 24 hours. Meeting point: Dakar Ferry Terminal.",
    time: "1 day ago",
    read: true,
    Icon: Bell,
    color: "text-sky-700",
    bg: "bg-sky-50",
  },
  {
    id: 4,
    type: "review",
    title: "New review",
    message: "James Okafor left a 5-star review for your Dakar City Tour with Fatou Ndiaye.",
    time: "3 days ago",
    read: true,
    Icon: Star,
    color: "text-[#D4A72C]",
    bg: "bg-yellow-50",
  },
  {
    id: 5,
    type: "message",
    title: "Message from guide",
    message: "Mamadou Diop: 'Looking forward to our tour! I'll bring extra water, the weather looks warm.'",
    time: "4 days ago",
    read: true,
    Icon: MessageSquare,
    color: "text-slate-700",
    bg: "bg-slate-50",
  },
]

export function NotificationsPage({ navigate }: { navigate: (v: View) => void }) {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-3xl text-gray-900">Notifications</h1>
        <button className="text-xs font-medium text-teal-700 hover:text-teal-800 transition-colors">
          Mark all as read
        </button>
      </div>

      <div className="space-y-3">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`bg-white rounded-2xl border shadow-sm p-4 flex gap-4 transition-all ${
              !n.read ? "border-teal-200 bg-teal-50/30" : "border-slate-200"
            }`}
          >
            <div className={`w-10 h-10 rounded-xl ${n.bg} flex items-center justify-center flex-shrink-0`}>
              <n.Icon className={`w-5 h-5 ${n.color}`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <p className={`text-sm font-semibold ${!n.read ? "text-gray-900" : "text-slate-700"}`}>
                  {n.title}
                </p>
                <p className="text-xs text-slate-400 flex-shrink-0">{n.time}</p>
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">{n.message}</p>
            </div>
            {!n.read && (
              <div className="w-2 h-2 rounded-full bg-teal-700 flex-shrink-0 mt-2" />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// REVIEW PAGE
// ─────────────────────────────────────────────

export function ReviewPage({ navigate }: { navigate: (v: View) => void }) {
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [comment, setComment] = useState("")
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-4 sm:px-6 py-16 text-center">
        <div className="w-20 h-20 rounded-full bg-yellow-50 flex items-center justify-center mx-auto mb-6">
          <Star className="w-10 h-10 text-[#D4A72C] fill-[#D4A72C]" />
        </div>
        <h1 className="font-display text-3xl text-gray-900 mb-3">Thank you for your review!</h1>
        <p className="text-slate-500 mb-8">Your feedback helps other travellers discover great guides.</p>
        <button
          onClick={() => navigate("home")}
          className="px-6 py-3 bg-teal-700 text-white font-semibold rounded-xl hover:bg-teal-800 transition-colors"
        >
          Back to home
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 py-8">
      <button
        onClick={() => navigate("tourist-bookings")}
        className="flex items-center gap-2 text-sm text-slate-500 hover:text-gray-900 mb-6 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        Back to bookings
      </button>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6 pb-5 border-b border-slate-100">
          <img
            src="https://images.unsplash.com/photo-1764084052338-23a317e34ea1?w=100&h=100&fit=crop&auto=format"
            alt="Guide"
            className="w-12 h-12 rounded-xl object-cover"
          />
          <div>
            <p className="font-semibold text-gray-900">Mamadou Diop</p>
            <p className="text-xs text-slate-500">Gorée Island · Nov 30, 2025</p>
          </div>
        </div>

        <h2 className="font-display text-2xl text-gray-900 mb-2">How was your experience?</h2>
        <p className="text-sm text-slate-500 mb-6">Your review will be visible to other travellers.</p>

        <div className="flex gap-2 mb-6 justify-center">
          {[1, 2, 3, 4, 5].map((i) => (
            <button
              key={i}
              onClick={() => setRating(i)}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(0)}
              className="transition-transform hover:scale-110"
            >
              <Star
                className={`w-10 h-10 transition-colors ${
                  i <= (hover || rating)
                    ? "text-[#D4A72C] fill-[#D4A72C]"
                    : "text-slate-200 fill-slate-200"
                }`}
              />
            </button>
          ))}
        </div>

        <div className="mb-6">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">
            Tell us about your experience
          </label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="What made this tour special? How was the guide?"
            rows={4}
            className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-gray-900 placeholder-slate-400 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-all resize-none"
          />
        </div>

        <button
          disabled={rating === 0}
          onClick={() => setSubmitted(true)}
          className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${
            rating > 0
              ? "bg-teal-700 hover:bg-teal-800 text-white"
              : "bg-slate-100 text-slate-400 cursor-not-allowed"
          }`}
        >
          Submit review
        </button>
      </div>
    </div>
  )
}
