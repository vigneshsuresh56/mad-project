import { cn } from "@/lib/utils";
import { useNavigate, useSearch } from "@tanstack/react-router";
import {
  Accessibility,
  ArrowUpDown,
  Calendar,
  Car,
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  Navigation,
  Search,
  Shield,
  SlidersHorizontal,
  Star,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { SpotCard } from "../components/SpotCard";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { Modal } from "../components/ui/Modal";
import { Button } from "../components/ui/ParkButton";
import { useAuth } from "../hooks/useAuth";
import { useCreateReservation } from "../hooks/useReservations";
import { useSearchSpots } from "../hooks/useSpots";
import { Amenity, AvailabilityStatus, type ParkingSpot } from "../types";

// ── Constants ──────────────────────────────────────────────────────────────────

const AMENITY_OPTIONS: { value: Amenity; label: string; icon: typeof Car }[] = [
  { value: Amenity.evCharging, label: "EV Charging", icon: Zap },
  { value: Amenity.covered, label: "Covered", icon: Car },
  { value: Amenity.twentyFourHours, label: "24/7 Access", icon: Clock },
  { value: Amenity.security, label: "Security", icon: Shield },
  { value: Amenity.valetParking, label: "Valet", icon: Star },
  { value: Amenity.handicapped, label: "Accessible", icon: Accessibility },
];

const SORT_OPTIONS = [
  { value: "price", label: "Price: Low → High" },
  { value: "availability", label: "Availability" },
  { value: "distance", label: "Distance" },
] as const;
type SortKey = (typeof SORT_OPTIONS)[number]["value"];

// Map viewport bounds (NYC area, normalized 0→1)
const MAP_BOUNDS = {
  latMin: 40.63,
  latMax: 40.78,
  lngMin: -74.02,
  lngMax: -73.77,
};

function latLngToPercent(lat: number, lng: number) {
  const x =
    ((lng - MAP_BOUNDS.lngMin) / (MAP_BOUNDS.lngMax - MAP_BOUNDS.lngMin)) * 100;
  const y =
    (1 - (lat - MAP_BOUNDS.latMin) / (MAP_BOUNDS.latMax - MAP_BOUNDS.latMin)) *
    100;
  return { x: Math.max(2, Math.min(98, x)), y: Math.max(2, Math.min(98, y)) };
}

function markerColor(status: AvailabilityStatus) {
  if (status === AvailabilityStatus.available) return "#10b981"; // emerald
  if (status === AvailabilityStatus.maintenance) return "#f59e0b"; // amber/gold
  return "#ef4444"; // red
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function SpotMarker({
  spot,
  isHighlighted,
  onClick,
}: {
  spot: ParkingSpot;
  isHighlighted: boolean;
  onClick: () => void;
}) {
  const { x, y } = latLngToPercent(spot.latitude, spot.longitude);
  const color = markerColor(spot.status);
  const isAvailable = spot.status === AvailabilityStatus.available;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${spot.name} — ${spot.status}`}
      data-ocid="map-marker"
      style={
        {
          left: `${x}%`,
          top: `${y}%`,
          "--marker-color": color,
        } as React.CSSProperties
      }
      className={cn(
        "absolute -translate-x-1/2 -translate-y-1/2 group z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full",
        "transition-transform duration-200",
        isHighlighted && "z-20 scale-125",
      )}
    >
      {/* Pulse ring for available spots */}
      {isAvailable && (
        <span
          className="absolute inset-0 rounded-full opacity-40 animate-ping"
          style={{ backgroundColor: color }}
        />
      )}
      {/* Marker circle */}
      <span
        className={cn(
          "relative flex items-center justify-center w-8 h-8 rounded-full border-2 border-white/80 shadow-lg",
          "transition-all duration-200 group-hover:scale-110",
          isHighlighted && "border-white shadow-xl",
        )}
        style={{ backgroundColor: color }}
      >
        <MapPin className="h-3.5 w-3.5 text-white fill-white/80" />
      </span>
      {/* Price bubble on hover/highlight */}
      {isHighlighted && (
        <span
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-0.5 rounded-md text-xs font-bold text-white shadow-lg whitespace-nowrap"
          style={{ backgroundColor: color }}
        >
          ${spot.pricePerHour}/hr
        </span>
      )}
    </button>
  );
}

function MapPanel({
  spots,
  highlightedId,
  onMarkerClick,
  userLocation,
  onLocate,
}: {
  spots: ParkingSpot[];
  highlightedId: bigint | null;
  onMarkerClick: (spot: ParkingSpot) => void;
  userLocation: { x: number; y: number } | null;
  onLocate: () => void;
}) {
  return (
    <div
      className="relative w-full h-full min-h-[340px] overflow-hidden rounded-2xl border border-border bg-card"
      data-ocid="map-panel"
    >
      {/* SVG road network background */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        role="img"
        aria-label="Parking map"
      >
        {/* Base dark map bg */}
        <rect width="800" height="600" fill="oklch(0.13 0 0)" />
        {/* Water */}
        <ellipse
          cx="720"
          cy="450"
          rx="180"
          ry="300"
          fill="oklch(0.18 0.04 220)"
          opacity="0.6"
        />
        <ellipse
          cx="40"
          cy="560"
          rx="120"
          ry="140"
          fill="oklch(0.18 0.04 220)"
          opacity="0.4"
        />
        {/* Parks */}
        <rect
          x="280"
          y="140"
          width="90"
          height="70"
          rx="8"
          fill="oklch(0.22 0.05 142)"
          opacity="0.5"
        />
        <rect
          x="120"
          y="320"
          width="60"
          height="50"
          rx="6"
          fill="oklch(0.22 0.05 142)"
          opacity="0.4"
        />
        {/* Major roads */}
        <line
          x1="0"
          y1="300"
          x2="800"
          y2="300"
          stroke="oklch(0.28 0 0)"
          strokeWidth="12"
        />
        <line
          x1="0"
          y1="200"
          x2="800"
          y2="200"
          stroke="oklch(0.28 0 0)"
          strokeWidth="8"
        />
        <line
          x1="0"
          y1="420"
          x2="800"
          y2="420"
          stroke="oklch(0.28 0 0)"
          strokeWidth="8"
        />
        <line
          x1="200"
          y1="0"
          x2="200"
          y2="600"
          stroke="oklch(0.28 0 0)"
          strokeWidth="12"
        />
        <line
          x1="400"
          y1="0"
          x2="400"
          y2="600"
          stroke="oklch(0.28 0 0)"
          strokeWidth="8"
        />
        <line
          x1="600"
          y1="0"
          x2="600"
          y2="600"
          stroke="oklch(0.28 0 0)"
          strokeWidth="8"
        />
        {/* Diagonal roads */}
        <line
          x1="0"
          y1="600"
          x2="400"
          y2="0"
          stroke="oklch(0.25 0 0)"
          strokeWidth="6"
        />
        <line
          x1="400"
          y1="600"
          x2="800"
          y2="100"
          stroke="oklch(0.25 0 0)"
          strokeWidth="5"
        />
        {/* Minor roads */}
        <line
          x1="0"
          y1="100"
          x2="800"
          y2="100"
          stroke="oklch(0.22 0 0)"
          strokeWidth="4"
        />
        <line
          x1="0"
          y1="500"
          x2="800"
          y2="500"
          stroke="oklch(0.22 0 0)"
          strokeWidth="4"
        />
        <line
          x1="100"
          y1="0"
          x2="100"
          y2="600"
          stroke="oklch(0.22 0 0)"
          strokeWidth="4"
        />
        <line
          x1="300"
          y1="0"
          x2="300"
          y2="600"
          stroke="oklch(0.22 0 0)"
          strokeWidth="3"
        />
        <line
          x1="500"
          y1="0"
          x2="500"
          y2="600"
          stroke="oklch(0.22 0 0)"
          strokeWidth="3"
        />
        <line
          x1="700"
          y1="0"
          x2="700"
          y2="600"
          stroke="oklch(0.22 0 0)"
          strokeWidth="3"
        />
        {/* Road center lines */}
        <line
          x1="0"
          y1="300"
          x2="800"
          y2="300"
          stroke="oklch(0.35 0.05 87)"
          strokeWidth="1"
          strokeDasharray="20,15"
        />
        <line
          x1="200"
          y1="0"
          x2="200"
          y2="600"
          stroke="oklch(0.35 0.05 87)"
          strokeWidth="1"
          strokeDasharray="20,15"
        />
        {/* City blocks */}
        {[60, 160, 260, 360, 460, 560, 660, 760].map((x) =>
          [60, 160, 260, 360, 460, 560].map((y) => (
            <rect
              key={`${x}-${y}`}
              x={x - 30}
              y={y - 25}
              width="60"
              height="50"
              rx="4"
              fill="oklch(0.17 0 0)"
              opacity="0.8"
            />
          )),
        )}
        {/* Grid overlay */}
        <rect width="800" height="600" fill="url(#grid)" opacity="0.08" />
        <defs>
          <pattern
            id="grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="oklch(0.5 0 0)"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
      </svg>

      {/* Gradient vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30 pointer-events-none" />

      {/* Spot markers */}
      {spots.map((spot) => (
        <SpotMarker
          key={spot.id.toString()}
          spot={spot}
          isHighlighted={highlightedId === spot.id}
          onClick={() => onMarkerClick(spot)}
        />
      ))}

      {/* User location marker */}
      {userLocation && (
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2 z-30"
          style={{ left: `${userLocation.x}%`, top: `${userLocation.y}%` }}
        >
          <span className="absolute inset-0 rounded-full bg-blue-500 opacity-30 animate-ping" />
          <span className="relative flex items-center justify-center w-5 h-5 rounded-full bg-blue-500 border-2 border-white shadow-lg">
            <span className="w-2 h-2 rounded-full bg-white" />
          </span>
        </div>
      )}

      {/* Map controls */}
      <div className="absolute top-3 right-3 flex flex-col gap-2">
        <button
          type="button"
          onClick={onLocate}
          aria-label="Find my location"
          data-ocid="map-locate"
          className="w-9 h-9 flex items-center justify-center rounded-xl bg-card/90 backdrop-blur border border-border shadow-md text-muted-foreground hover:text-primary transition-smooth hover:border-primary/40"
        >
          <Navigation className="h-4 w-4" />
        </button>
      </div>

      {/* Legend */}
      <div className="absolute bottom-3 left-3 flex items-center gap-3 px-3 py-2 bg-black/60 backdrop-blur-md rounded-xl border border-white/10">
        {[
          { color: "#10b981", label: "Available" },
          { color: "#ef4444", label: "Occupied" },
          { color: "#f59e0b", label: "Maintenance" },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: color }}
            />
            <span className="text-xs text-white/80">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// 3-day mini calendar showing availability
function AvailabilityCalendar({ pricePerHour }: { pricePerHour: number }) {
  const today = new Date();
  const days = [0, 1, 2].map((offset) => {
    const d = new Date(today);
    d.setDate(today.getDate() + offset);
    return d;
  });
  const slots = ["08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00"];
  const [selectedSlot, setSelectedSlot] = useState<{
    day: number;
    slot: string;
  } | null>(null);

  // Pseudo-random availability based on day+slot hash
  const isAvailable = (dayIdx: number, slot: string) => {
    const hash = (dayIdx * 7 + slot.charCodeAt(0) + slot.charCodeAt(3)) % 3;
    return hash !== 0;
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2">
        {days.map((day, dayIdx) => (
          <div key={day.toDateString()} className="space-y-1.5">
            <div className="text-center">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                {dayIdx === 0
                  ? "Today"
                  : day.toLocaleDateString("en", { weekday: "short" })}
              </p>
              <p className="text-xs text-muted-foreground">{day.getDate()}</p>
            </div>
            {slots.slice(0, 4).map((slot) => {
              const avail = isAvailable(dayIdx, slot);
              const isSelected =
                selectedSlot?.day === dayIdx && selectedSlot.slot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  disabled={!avail}
                  onClick={() =>
                    avail && setSelectedSlot({ day: dayIdx, slot })
                  }
                  className={cn(
                    "w-full py-1 text-xs rounded-md border transition-smooth",
                    avail
                      ? isSelected
                        ? "bg-primary border-primary text-primary-foreground font-semibold"
                        : "bg-muted/40 border-border text-foreground hover:border-primary/40 hover:bg-primary/10 cursor-pointer"
                      : "bg-destructive/10 border-destructive/20 text-destructive/60 cursor-not-allowed",
                  )}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      {selectedSlot && (
        <p className="text-xs text-primary font-medium text-center">
          Selected:{" "}
          {days[selectedSlot.day].toLocaleDateString("en", {
            weekday: "short",
            month: "short",
            day: "numeric",
          })}{" "}
          at {selectedSlot.slot} · ${pricePerHour}/hr
        </p>
      )}
    </div>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────────

export default function MapPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();

  // Filter state
  const [query, setQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState<number | undefined>();
  const [selectedAmenities, setSelectedAmenities] = useState<Amenity[]>([]);
  const [availabilityOnly, setAvailabilityOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>("availability");

  // Map state
  const [highlightedSpotId, setHighlightedSpotId] = useState<bigint | null>(
    null,
  );
  const [userLocation, setUserLocation] = useState<{
    x: number;
    y: number;
  } | null>(null);

  // Detail/reserve modal state
  const [detailSpot, setDetailSpot] = useState<ParkingSpot | null>(null);
  const [reserveStep, setReserveStep] = useState<"detail" | "booking">(
    "detail",
  );
  const [hours, setHours] = useState(2);
  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    d.setMinutes(0, 0, 0);
    d.setHours(d.getHours() + 1);
    return d.toISOString().slice(0, 16);
  });

  const listPanelRef = useRef<HTMLDivElement>(null);

  const { data: spots = [], isLoading } = useSearchSpots({
    amenities: selectedAmenities,
    maxPrice,
  });

  const { mutate: createReservation, isPending } = useCreateReservation();

  // Filter + sort
  const filtered = useMemo(() => {
    let result = spots.filter((s) => {
      if (query && !s.name.toLowerCase().includes(query.toLowerCase()))
        return false;
      if (availabilityOnly && s.status !== AvailabilityStatus.available)
        return false;
      return true;
    });

    if (sortKey === "price")
      result = [...result].sort((a, b) => a.pricePerHour - b.pricePerHour);
    else if (sortKey === "availability")
      result = [...result].sort(
        (a, b) => Number(b.availableSpots) - Number(a.availableSpots),
      );
    // distance sort: just use original order (no real geolocation)

    return result;
  }, [spots, query, availabilityOnly, sortKey]);

  const activeFilterCount =
    selectedAmenities.length + (maxPrice ? 1 : 0) + (availabilityOnly ? 1 : 0);

  const toggleAmenity = (a: Amenity) =>
    setSelectedAmenities((prev) =>
      prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a],
    );

  const clearFilters = () => {
    setQuery("");
    setSelectedAmenities([]);
    setMaxPrice(undefined);
    setAvailabilityOnly(false);
  };

  const handleMarkerClick = useCallback((spot: ParkingSpot) => {
    setHighlightedSpotId(spot.id);
    // Scroll list to the card
    setTimeout(() => {
      const card = listPanelRef.current?.querySelector(
        `[data-spot-id="${spot.id}"]`,
      );
      card?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 50);
  }, []);

  const handleOpenDetail = (spot: ParkingSpot) => {
    setDetailSpot(spot);
    setReserveStep("detail");
    setHours(2);
  };

  const handleLocate = () => {
    navigator.geolocation?.getCurrentPosition(
      (pos) => {
        const { x, y } = latLngToPercent(
          pos.coords.latitude,
          pos.coords.longitude,
        );
        setUserLocation({ x, y });
        toast.success("Location found!");
      },
      () => toast.error("Could not access location"),
    );
  };

  const handleReserve = () => {
    if (!isAuthenticated) {
      toast.info("Sign in to reserve a parking spot");
      login();
      return;
    }
    setReserveStep("booking");
  };

  const handleConfirmReserve = () => {
    if (!detailSpot) return;
    createReservation(
      {
        spotId: detailSpot.id,
        startTime: BigInt(new Date(startDate).getTime()),
        durationHours: BigInt(hours),
      },
      {
        onSuccess: () => {
          toast.success("Booking confirmed — go to Dashboard to view details", {
            icon: <CheckCircle2 className="h-4 w-4 text-emerald-500" />,
            duration: 5000,
          });
          setDetailSpot(null);
          navigate({ to: "/dashboard" });
        },
        onError: () =>
          toast.error("Failed to create reservation. Please try again."),
      },
    );
  };

  const totalCost = detailSpot
    ? (detailSpot.pricePerHour * hours).toFixed(2)
    : "0";

  return (
    <Layout>
      {/* Top bar: search + sort + filter toggle */}
      <div className="flex flex-col gap-3 mb-4" data-ocid="map-page">
        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <input
              type="search"
              placeholder="Search by name, city or area…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-11 pl-10 pr-10 bg-card border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
              data-ocid="search-input"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Sort */}
          <div className="relative shrink-0 hidden sm:block">
            <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
            <select
              value={sortKey}
              onChange={(e) => setSortKey(e.target.value as SortKey)}
              className="h-11 pl-9 pr-8 bg-card border border-border rounded-xl text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring appearance-none cursor-pointer"
              data-ocid="sort-select"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
          </div>

          {/* Filter toggle */}
          <Button
            variant={activeFilterCount > 0 ? "primary" : "ghost"}
            size="sm"
            onClick={() => setShowFilters((v) => !v)}
            className="shrink-0 h-11"
            data-ocid="filter-toggle"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span className="hidden sm:inline">Filters</span>
            {activeFilterCount > 0 && (
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white/20 text-xs font-bold">
                {activeFilterCount}
              </span>
            )}
          </Button>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            <span className="font-semibold text-foreground">
              {filtered.length}
            </span>{" "}
            spots found
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={clearFilters}
                className="ml-3 text-xs text-primary hover:underline"
                data-ocid="clear-filters"
              >
                Clear all filters
              </button>
            )}
          </span>
        </div>
      </div>

      {/* Filter drawer */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden mb-4"
          >
            <div
              className="p-4 bg-card border border-border rounded-2xl space-y-5"
              data-ocid="filter-panel"
            >
              {/* Amenities */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                  Amenities
                </p>
                <div className="flex flex-wrap gap-2">
                  {AMENITY_OPTIONS.map(({ value, label, icon: Icon }) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => toggleAmenity(value)}
                      data-ocid="amenity-filter"
                      className={cn(
                        "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-smooth",
                        selectedAmenities.includes(value)
                          ? "bg-primary/15 border-primary/40 text-primary"
                          : "bg-background border-border text-muted-foreground hover:text-foreground hover:border-border/80",
                      )}
                    >
                      <Icon className="h-3 w-3" />
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price + Availability */}
              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-3">
                  <label
                    htmlFor="max-price"
                    className="text-xs font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap"
                  >
                    Max $/hr
                  </label>
                  <div className="relative">
                    <input
                      id="max-price"
                      type="number"
                      min={1}
                      max={100}
                      placeholder="Any"
                      value={maxPrice ?? ""}
                      onChange={(e) =>
                        setMaxPrice(
                          e.target.value ? Number(e.target.value) : undefined,
                        )
                      }
                      className="w-24 h-9 pl-6 pr-3 bg-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      data-ocid="price-filter"
                    />
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                      $
                    </span>
                  </div>
                  {maxPrice && (
                    <button
                      type="button"
                      onClick={() => setMaxPrice(undefined)}
                      className="text-xs text-muted-foreground hover:text-foreground"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>

                {/* Availability toggle */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    id="availability-toggle"
                    role="switch"
                    aria-checked={availabilityOnly}
                    onClick={() => setAvailabilityOnly((v) => !v)}
                    onKeyDown={(e) =>
                      e.key === "Enter" && setAvailabilityOnly((v) => !v)
                    }
                    data-ocid="availability-toggle"
                    className={cn(
                      "relative w-9 h-5 rounded-full transition-smooth cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      availabilityOnly
                        ? "bg-primary border-primary"
                        : "bg-muted border-border",
                    )}
                  >
                    <span
                      className={cn(
                        "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all duration-200",
                        availabilityOnly ? "left-4" : "left-0.5",
                      )}
                    />
                  </button>
                  <label
                    htmlFor="availability-toggle"
                    className="text-xs font-medium text-muted-foreground cursor-pointer"
                  >
                    Available only
                  </label>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main split layout */}
      <div className="flex flex-col lg:flex-row gap-4 h-[calc(100vh-280px)] min-h-[500px]">
        {/* Map — 60% */}
        <div className="lg:w-[60%] h-64 lg:h-full shrink-0">
          <MapPanel
            spots={filtered}
            highlightedId={highlightedSpotId}
            onMarkerClick={(spot) => {
              handleMarkerClick(spot);
              handleOpenDetail(spot);
            }}
            userLocation={userLocation}
            onLocate={handleLocate}
          />
        </div>

        {/* List panel — 40% */}
        <div className="lg:w-[40%] flex flex-col min-h-0">
          {/* Mobile sort */}
          <div className="sm:hidden mb-2">
            <div className="relative">
              <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
              <select
                value={sortKey}
                onChange={(e) => setSortKey(e.target.value as SortKey)}
                className="w-full h-10 pl-9 pr-8 bg-card border border-border rounded-xl text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring appearance-none"
                data-ocid="sort-select-mobile"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
            </div>
          </div>

          {/* Scrollable list */}
          <div
            ref={listPanelRef}
            className="flex-1 overflow-y-auto space-y-3 pr-1 scrollbar-thin"
            data-ocid="spots-list"
          >
            {isLoading ? (
              <LoadingSpinner className="py-20" text="Finding parking spots…" />
            ) : filtered.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center py-20 text-center"
                data-ocid="spots-empty"
              >
                <div className="w-16 h-16 rounded-2xl bg-muted/40 flex items-center justify-center mb-4">
                  <MapPin className="h-8 w-8 text-muted-foreground/50" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">
                  No spots found
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Try adjusting your search or filters
                </p>
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  Clear all filters
                </Button>
              </motion.div>
            ) : (
              filtered.map((spot, index) => (
                <motion.div
                  key={spot.id.toString()}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                  data-spot-id={spot.id.toString()}
                >
                  <div
                    onClick={() => setHighlightedSpotId(spot.id)}
                    onKeyDown={(e) =>
                      e.key === "Enter" && setHighlightedSpotId(spot.id)
                    }
                    role="presentation"
                    className={cn(
                      "transition-smooth",
                      highlightedSpotId === spot.id &&
                        "ring-2 ring-primary/60 rounded-2xl shadow-lg shadow-primary/10",
                    )}
                  >
                    <SpotCard
                      spot={spot}
                      onReserve={handleOpenDetail}
                      onViewDetails={handleOpenDetail}
                    />
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Detail / Booking Modal */}
      <Modal
        open={!!detailSpot}
        onClose={() => setDetailSpot(null)}
        title={
          reserveStep === "detail"
            ? (detailSpot?.name ?? "")
            : "Confirm Booking"
        }
        size="md"
      >
        {detailSpot && reserveStep === "detail" && (
          <div className="space-y-5" data-ocid="spot-detail-modal">
            {/* Spot header */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground mt-0.5">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>
                    {detailSpot.latitude.toFixed(4)},{" "}
                    {detailSpot.longitude.toFixed(4)}
                  </span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-2xl font-bold font-display text-foreground">
                  ${detailSpot.pricePerHour}
                  <span className="text-sm font-normal text-muted-foreground">
                    /hr
                  </span>
                </p>
                <p className="text-xs text-muted-foreground">
                  {detailSpot.availableSpots.toString()} of{" "}
                  {detailSpot.totalSpots.toString()} open
                </p>
              </div>
            </div>

            {/* Status indicator */}
            <div
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium border",
                detailSpot.status === AvailabilityStatus.available
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-500"
                  : detailSpot.status === AvailabilityStatus.maintenance
                    ? "bg-amber-500/10 border-amber-500/30 text-amber-500"
                    : "bg-destructive/10 border-destructive/30 text-destructive",
              )}
            >
              <span
                className={cn(
                  "w-2 h-2 rounded-full",
                  detailSpot.status === AvailabilityStatus.available &&
                    "bg-emerald-500 animate-pulse",
                  detailSpot.status === AvailabilityStatus.maintenance &&
                    "bg-amber-500",
                  detailSpot.status === AvailabilityStatus.occupied &&
                    "bg-destructive",
                )}
              />
              {detailSpot.status === AvailabilityStatus.available
                ? "Available now"
                : detailSpot.status === AvailabilityStatus.maintenance
                  ? "Under maintenance"
                  : "Fully occupied"}
            </div>

            {/* Amenities */}
            {detailSpot.amenities.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                  Amenities
                </p>
                <div className="flex flex-wrap gap-2">
                  {detailSpot.amenities.map((amenity) => {
                    const opt = AMENITY_OPTIONS.find(
                      (o) => o.value === amenity,
                    );
                    if (!opt) return null;
                    const Icon = opt.icon;
                    return (
                      <span
                        key={amenity}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 border border-primary/20 rounded-lg text-xs font-medium text-primary"
                      >
                        <Icon className="h-3 w-3" />
                        {opt.label}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 3-day availability calendar */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                Availability Calendar
              </p>
              <AvailabilityCalendar pricePerHour={detailSpot.pricePerHour} />
            </div>

            {/* Actions */}
            <div className="pt-1">
              {isAuthenticated ? (
                <Button
                  variant="hero"
                  size="md"
                  onClick={handleReserve}
                  disabled={detailSpot.status !== AvailabilityStatus.available}
                  className="w-full"
                  data-ocid="detail-reserve-btn"
                >
                  <Calendar className="h-4 w-4" />
                  Reserve This Spot
                </Button>
              ) : (
                <div className="space-y-2">
                  <Button
                    variant="hero"
                    size="md"
                    onClick={() => {
                      login();
                    }}
                    className="w-full"
                    data-ocid="detail-login-btn"
                  >
                    Log in to Reserve
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    Sign in with Internet Identity to book
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {detailSpot && reserveStep === "booking" && (
          <div className="space-y-5" data-ocid="booking-modal">
            {/* Spot recap */}
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-xl border border-border">
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {detailSpot.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  ${detailSpot.pricePerHour}/hr
                </p>
              </div>
              <span className="text-xs px-2 py-1 bg-emerald-500/15 text-emerald-500 rounded-md font-medium border border-emerald-500/25">
                Available
              </span>
            </div>

            {/* Start date/time */}
            <div>
              <label
                htmlFor="start-time"
                className="text-sm font-medium text-foreground block mb-1.5"
              >
                Start time
              </label>
              <input
                id="start-time"
                type="datetime-local"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                min={new Date().toISOString().slice(0, 16)}
                className="w-full h-10 px-3 bg-card border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                data-ocid="start-time-input"
              />
            </div>

            {/* Duration */}
            <div>
              <label
                htmlFor="duration"
                className="text-sm font-medium text-foreground block mb-1.5"
              >
                Duration
              </label>
              <div className="relative">
                <select
                  id="duration"
                  value={hours}
                  onChange={(e) => setHours(Number(e.target.value))}
                  className="w-full h-10 pl-3 pr-8 bg-card border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring appearance-none"
                  data-ocid="duration-select"
                >
                  {[1, 2, 3, 4, 6, 8, 12, 24].map((h) => (
                    <option key={h} value={h}>
                      {h} {h === 1 ? "hour" : "hours"}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
              </div>
            </div>

            {/* Cost summary */}
            <div className="p-4 bg-primary/10 border border-primary/25 rounded-xl space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {hours}h × ${detailSpot.pricePerHour}/hr
                </span>
                <span className="font-medium text-foreground">
                  ${totalCost}
                </span>
              </div>
              <div className="border-t border-primary/20 pt-2 flex justify-between">
                <span className="text-sm font-semibold text-foreground">
                  Total
                </span>
                <span className="text-lg font-bold font-display text-primary">
                  ${totalCost}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                variant="ghost"
                size="md"
                onClick={() => setReserveStep("detail")}
                className="flex-1"
                data-ocid="booking-back"
              >
                Back
              </Button>
              <Button
                variant="hero"
                size="md"
                loading={isPending}
                onClick={handleConfirmReserve}
                className="flex-1"
                data-ocid="booking-confirm"
              >
                Confirm Booking
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </Layout>
  );
}
