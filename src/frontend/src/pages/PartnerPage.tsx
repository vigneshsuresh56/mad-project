import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  DollarSign,
  Edit3,
  MapPin,
  Percent,
  Plus,
  Power,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { PageLoader } from "../components/ui/LoadingSpinner";
import { Modal } from "../components/ui/Modal";
import { Badge, ReservationBadge } from "../components/ui/ParkBadge";
import { Button } from "../components/ui/ParkButton";
import { useAuth } from "../hooks/useAuth";
import {
  useCreateSpot,
  useMySpots,
  usePartnerBookings,
  useToggleSpotActive,
  useUpdateSpot,
} from "../hooks/usePartner";
import {
  Amenity,
  AvailabilityStatus,
  type CreateSpotRequest,
  type ParkingSpot,
  type UpdateSpotRequest,
} from "../types";

// ─── Constants ────────────────────────────────────────────────────────────────

const AMENITY_OPTIONS = [
  { value: Amenity.covered, label: "Covered", emoji: "🏠" },
  { value: Amenity.security, label: "Security", emoji: "🔒" },
  { value: Amenity.evCharging, label: "EV Charging", emoji: "⚡" },
  { value: Amenity.valetParking, label: "Valet", emoji: "🎩" },
  { value: Amenity.twentyFourHours, label: "24/7 Access", emoji: "🕐" },
  { value: Amenity.handicapped, label: "Accessible", emoji: "♿" },
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// Mock occupancy data for chart (last 7 days) — derived from real spots count
function mockOccupancy(spotCount: number) {
  const base = Math.min(spotCount * 12, 85);
  return DAYS.map((day, i) => ({
    day,
    pct: Math.max(
      10,
      Math.min(
        98,
        base +
          Math.round(Math.sin((i + 1) * 0.9) * 20 + (i % 2 === 0 ? 8 : -5)),
      ),
    ),
  }));
}

// ─── Multi-step form state ─────────────────────────────────────────────────────

const defaultForm = {
  name: "",
  address: "",
  latitude: "",
  longitude: "",
  pricePerHour: "",
  totalSpots: "",
  amenities: [] as Amenity[],
};

type FormState = typeof defaultForm;
type ModalMode = "create" | "edit";

// ─── Sub-components ────────────────────────────────────────────────────────────

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  color = "primary",
}: {
  icon: typeof DollarSign;
  label: string;
  value: string;
  sub?: string;
  color?: "primary" | "emerald" | "amber" | "secondary";
}) {
  const colorMap = {
    primary: "text-primary bg-primary/10 border-primary/20",
    emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    amber: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    secondary: "text-secondary bg-secondary/10 border-secondary/20",
  };
  return (
    <div className="bg-card border border-border rounded-2xl p-5 flex items-start gap-4">
      <div className={cn("rounded-xl p-2.5 border", colorMap[color])}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted-foreground mb-1">{label}</p>
        <p className="text-2xl font-bold font-display text-foreground">
          {value}
        </p>
        {sub && <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

function OccupancyChart({ spots }: { spots: ParkingSpot[] }) {
  const data = useMemo(() => mockOccupancy(spots.length), [spots.length]);
  const maxPct = Math.max(...data.map((d) => d.pct));

  return (
    <div className="bg-card border border-border rounded-2xl p-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">
            Occupancy Trend
          </h3>
        </div>
        <span className="text-xs text-muted-foreground">Last 7 days</span>
      </div>
      <div className="flex items-end gap-2 h-24">
        {data.map(({ day, pct }) => (
          <div key={day} className="flex-1 flex flex-col items-center gap-1">
            <span className="text-xs text-muted-foreground font-mono">
              {pct}%
            </span>
            <div
              className="w-full rounded-t-md overflow-hidden bg-muted/40"
              style={{ height: "64px" }}
            >
              <div
                className={cn(
                  "w-full rounded-t-md transition-smooth",
                  pct === maxPct
                    ? "bg-gradient-to-t from-primary to-secondary"
                    : pct > 70
                      ? "bg-emerald-500/70"
                      : pct > 40
                        ? "bg-primary/50"
                        : "bg-muted",
                )}
                style={{
                  height: `${(pct / 100) * 64}px`,
                  marginTop: `${64 - (pct / 100) * 64}px`,
                }}
              />
            </div>
            <span className="text-xs text-muted-foreground">{day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function LotCard({
  spot,
  onEdit,
  onToggle,
  toggling,
}: {
  spot: ParkingSpot;
  onEdit: (spot: ParkingSpot) => void;
  onToggle: (spot: ParkingSpot) => void;
  toggling: boolean;
}) {
  const availPct =
    spot.totalSpots > 0n
      ? Number((spot.availableSpots * 100n) / spot.totalSpots)
      : 0;
  const isActive = spot.isActive;

  return (
    <div
      className={cn(
        "bg-card border border-border rounded-2xl overflow-hidden transition-smooth group",
        "hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10",
        !isActive && "opacity-60",
      )}
      data-ocid="partner-lot-card"
    >
      {/* Top accent */}
      <div
        className={cn(
          "h-1 w-full",
          isActive
            ? "bg-gradient-to-r from-primary via-secondary to-emerald-500"
            : "bg-muted",
        )}
      />

      <div className="p-5">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold font-display text-foreground truncate">
              {spot.name}
            </h3>
            <div className="flex items-center gap-1 mt-1 text-muted-foreground">
              <MapPin className="h-3 w-3 shrink-0" />
              <span className="text-xs truncate">
                {spot.latitude.toFixed(4)}, {spot.longitude.toFixed(4)}
              </span>
            </div>
          </div>
          <Badge variant={isActive ? "available" : "occupied"} pulse={isActive}>
            {isActive ? "Active" : "Inactive"}
          </Badge>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="bg-muted/40 rounded-lg px-2.5 py-2 text-center">
            <p className="text-xs text-muted-foreground">Spots</p>
            <p className="text-sm font-bold font-display text-foreground">
              {spot.totalSpots.toString()}
            </p>
          </div>
          <div className="bg-muted/40 rounded-lg px-2.5 py-2 text-center">
            <p className="text-xs text-muted-foreground">Open</p>
            <p className="text-sm font-bold font-display text-emerald-400">
              {spot.availableSpots.toString()}
            </p>
          </div>
          <div className="bg-muted/40 rounded-lg px-2.5 py-2 text-center">
            <p className="text-xs text-muted-foreground">$/hr</p>
            <p className="text-sm font-bold font-display text-primary">
              ${spot.pricePerHour}
            </p>
          </div>
        </div>

        {/* Availability bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-muted-foreground">Availability</span>
            <span className="text-xs font-medium text-foreground">
              {availPct}%
            </span>
          </div>
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className={cn(
                "h-full rounded-full transition-smooth",
                availPct > 50
                  ? "bg-emerald-500"
                  : availPct > 20
                    ? "bg-amber-500"
                    : "bg-red-500",
              )}
              style={{ width: `${availPct}%` }}
            />
          </div>
        </div>

        {/* Action row */}
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(spot)}
            className="flex-1 text-xs"
            data-ocid="partner-edit-lot"
          >
            <Edit3 className="h-3.5 w-3.5" />
            Edit
          </Button>
          <Button
            variant={isActive ? "danger" : "secondary"}
            size="sm"
            onClick={() => onToggle(spot)}
            loading={toggling}
            className="flex-1 text-xs"
            data-ocid="partner-toggle-lot"
          >
            <Power className="h-3.5 w-3.5" />
            {isActive ? "Deactivate" : "Activate"}
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Multi-step form ───────────────────────────────────────────────────────────

const STEPS = ["Location", "Pricing", "Amenities", "Confirm"];

function StepIndicator({ current }: { current: number }) {
  return (
    <div className="flex items-center gap-0 mb-6">
      {STEPS.map((label, idx) => (
        <div key={label} className="flex items-center flex-1 last:flex-none">
          <div className="flex flex-col items-center">
            <div
              className={cn(
                "h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold transition-smooth border-2",
                idx < current
                  ? "bg-primary border-primary text-primary-foreground"
                  : idx === current
                    ? "bg-primary/20 border-primary text-primary"
                    : "bg-muted/40 border-border text-muted-foreground",
              )}
            >
              {idx < current ? <CheckCircle2 className="h-4 w-4" /> : idx + 1}
            </div>
            <span
              className={cn(
                "text-xs mt-1 font-medium",
                idx === current ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {label}
            </span>
          </div>
          {idx < STEPS.length - 1 && (
            <div
              className={cn(
                "flex-1 h-0.5 mx-1 mb-5 transition-smooth",
                idx < current ? "bg-primary" : "bg-border",
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function inputClass(error?: boolean) {
  return cn(
    "w-full h-10 px-3 bg-background border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
    error ? "border-destructive focus:ring-destructive/30" : "border-border",
  );
}

function FieldLabel({
  htmlFor,
  children,
}: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-sm font-medium text-foreground mb-1.5"
    >
      {children}
    </label>
  );
}

// ─── Bookings table ────────────────────────────────────────────────────────────

function BookingsSection({ spotId }: { spotId: bigint | null }) {
  const { data: bookings = [], isLoading } = usePartnerBookings(spotId);

  if (isLoading) {
    return (
      <div className="space-y-2">
        {(["sk1", "sk2", "sk3"] as const).map((k) => (
          <div key={k} className="h-12 bg-muted/30 rounded-lg animate-pulse" />
        ))}
      </div>
    );
  }

  if (bookings.length === 0) {
    return (
      <div
        className="text-center py-8 text-muted-foreground"
        data-ocid="bookings-empty"
      >
        <Calendar className="h-8 w-8 mx-auto mb-2 opacity-40" />
        <p className="text-sm">No bookings yet for this lot</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm" data-ocid="bookings-table">
        <thead>
          <tr className="border-b border-border">
            {[
              "Reservation ID",
              "Spot ID",
              "User",
              "Date",
              "Duration",
              "Total",
              "Status",
            ].map((h) => (
              <th
                key={h}
                className="text-left text-xs text-muted-foreground font-medium py-2 px-3 first:pl-0"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => {
            const startDate = new Date(Number(b.startTime) / 1_000_000);
            const durationMs = Number(b.endTime - b.startTime) / 1_000_000;
            const durationHrs = Math.round(durationMs / 3_600_000);
            const principal = b.userId.toString();
            const shortPrincipal =
              principal.length > 12
                ? `${principal.slice(0, 6)}…${principal.slice(-4)}`
                : principal;

            return (
              <tr
                key={b.id.toString()}
                className="border-b border-border/50 hover:bg-muted/20 transition-smooth"
                data-ocid="booking-row"
              >
                <td className="py-3 px-3 pl-0 font-mono text-xs text-muted-foreground">
                  #{b.id.toString()}
                </td>
                <td className="py-3 px-3 font-mono text-xs text-muted-foreground">
                  #{b.spotId.toString()}
                </td>
                <td className="py-3 px-3 font-mono text-xs text-foreground">
                  {shortPrincipal}
                </td>
                <td className="py-3 px-3 text-xs text-foreground">
                  {startDate.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "2-digit",
                  })}
                </td>
                <td className="py-3 px-3 text-xs text-foreground text-right">
                  {durationHrs}h
                </td>
                <td className="py-3 px-3 text-xs font-semibold text-foreground text-right">
                  ${b.totalPrice.toFixed(2)}
                </td>
                <td className="py-3 px-3">
                  <ReservationBadge status={b.status} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function PartnerPage() {
  const { isAuthenticated, isLoading: authLoading, login } = useAuth();
  const navigate = useNavigate();
  const { data: spots = [], isLoading } = useMySpots();
  const { mutate: createSpot, isPending: creating } = useCreateSpot();
  const { mutate: updateSpot, isPending: updating } = useUpdateSpot();
  const { mutate: toggleActive, isPending: toggling } = useToggleSpotActive();

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>("create");
  const [editingSpot, setEditingSpot] = useState<ParkingSpot | null>(null);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(defaultForm);
  const [selectedSpotId, setSelectedSpotId] = useState<bigint | null>(null);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});

  useEffect(() => {
    if (!authLoading && !isAuthenticated) navigate({ to: "/login" });
  }, [isAuthenticated, authLoading, navigate]);

  // Derived stats
  const totalLots = spots.length;
  const totalSpots = spots.reduce((acc, s) => acc + Number(s.totalSpots), 0);
  const avgOccupancy =
    totalSpots > 0
      ? Math.round(
          (spots.reduce(
            (acc, s) => acc + (Number(s.totalSpots) - Number(s.availableSpots)),
            0,
          ) /
            totalSpots) *
            100,
        )
      : 0;
  const monthRevenue = spots.reduce(
    (acc, s) =>
      acc +
      s.pricePerHour * (Number(s.totalSpots) - Number(s.availableSpots)) * 8,
    0,
  );

  // Set first spot as default for bookings table
  useEffect(() => {
    if (spots.length > 0 && selectedSpotId === null) {
      setSelectedSpotId(spots[0].id);
    }
  }, [spots, selectedSpotId]);

  const openCreate = () => {
    setModalMode("create");
    setEditingSpot(null);
    setForm(defaultForm);
    setStep(0);
    setErrors({});
    setModalOpen(true);
  };

  const openEdit = (spot: ParkingSpot) => {
    setModalMode("edit");
    setEditingSpot(spot);
    setForm({
      name: spot.name,
      address: `${spot.latitude.toFixed(4)}, ${spot.longitude.toFixed(4)}`,
      latitude: String(spot.latitude),
      longitude: String(spot.longitude),
      pricePerHour: String(spot.pricePerHour),
      totalSpots: String(Number(spot.totalSpots)),
      amenities: [...spot.amenities],
    });
    setStep(0);
    setErrors({});
    setModalOpen(true);
  };

  const handleField = (k: keyof FormState, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const toggleAmenity = (a: Amenity) =>
    setForm((f) => ({
      ...f,
      amenities: f.amenities.includes(a)
        ? f.amenities.filter((x) => x !== a)
        : [...f.amenities, a],
    }));

  const validateStep = (): boolean => {
    const newErrors: typeof errors = {};
    if (step === 0) {
      if (!form.name.trim()) newErrors.name = "Name is required";
      if (!form.latitude || Number.isNaN(Number(form.latitude)))
        newErrors.latitude = "Valid latitude required";
      if (!form.longitude || Number.isNaN(Number(form.longitude)))
        newErrors.longitude = "Valid longitude required";
    }
    if (step === 1) {
      if (!form.pricePerHour || Number(form.pricePerHour) <= 0)
        newErrors.pricePerHour = "Valid price required";
      if (!form.totalSpots || Number(form.totalSpots) < 1)
        newErrors.totalSpots = "At least 1 spot required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep()) return;
    setStep((s) => s + 1);
  };

  const handleBack = () => setStep((s) => s - 1);

  const handleSubmit = () => {
    if (modalMode === "create") {
      const req: CreateSpotRequest = {
        name: form.name.trim(),
        latitude: Number(form.latitude),
        longitude: Number(form.longitude),
        pricePerHour: Number(form.pricePerHour),
        totalSpots: BigInt(Number(form.totalSpots)),
        amenities: form.amenities,
        photoUrls: [],
      };
      createSpot(req, {
        onSuccess: () => {
          toast.success("Parking lot created successfully!");
          setModalOpen(false);
          setForm(defaultForm);
          setStep(0);
        },
        onError: () => toast.error("Failed to create lot. Please try again."),
      });
    } else if (editingSpot) {
      const req: UpdateSpotRequest = {
        id: editingSpot.id,
        name: form.name.trim(),
        latitude: Number(form.latitude),
        longitude: Number(form.longitude),
        pricePerHour: Number(form.pricePerHour),
        totalSpots: BigInt(Number(form.totalSpots)),
        amenities: form.amenities,
        photoUrls: editingSpot.photoUrls,
      };
      updateSpot(req, {
        onSuccess: () => {
          toast.success("Lot updated successfully!");
          setModalOpen(false);
          setEditingSpot(null);
        },
        onError: () => toast.error("Failed to update lot. Please try again."),
      });
    }
  };

  const handleToggle = (spot: ParkingSpot) => {
    toggleActive(spot.id, {
      onSuccess: () =>
        toast.success(
          `Lot ${spot.isActive ? "deactivated" : "activated"} successfully.`,
        ),
      onError: () => toast.error("Failed to update lot status."),
    });
  };

  if (authLoading) return <PageLoader />;

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-5 max-w-sm">
          <div className="h-16 w-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto">
            <Building2 className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold font-display text-foreground">
              Partner Access Required
            </h2>
            <p className="text-sm text-muted-foreground mt-2">
              Sign in with your partner credentials to access the dashboard.
            </p>
          </div>
          <Button
            variant="hero"
            size="lg"
            onClick={login}
            data-ocid="partner-login"
          >
            Sign In to Dashboard
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <Layout>
      <div className="space-y-8 pb-12" data-ocid="partner-page">
        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="h-8 w-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Building2 className="h-4 w-4 text-primary" />
              </div>
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                Partner Dashboard
              </span>
            </div>
            <h1 className="text-3xl font-bold font-display text-foreground">
              My Parking Lots
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage your locations, monitor bookings, and grow your revenue.
            </p>
          </div>
          <Button
            variant="hero"
            size="md"
            onClick={openCreate}
            data-ocid="add-lot-btn"
          >
            <Plus className="h-4 w-4" />
            Add New Lot
          </Button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {(["s1", "s2", "s3", "s4"] as const).map((k) => (
              <div
                key={k}
                className="h-28 bg-card border border-border rounded-2xl animate-pulse"
              />
            ))}
          </div>
        ) : spots.length === 0 ? (
          /* ── Empty state ──────────────────────────────────────────────── */
          <div
            className="flex flex-col items-center justify-center py-24 text-center"
            data-ocid="partner-empty"
          >
            <div className="relative mb-6">
              <div className="h-24 w-24 rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/20 flex items-center justify-center">
                <Building2 className="h-12 w-12 text-primary" />
              </div>
              <div className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
            </div>
            <h2 className="text-2xl font-bold font-display text-foreground mb-3">
              Welcome to Your Partner Dashboard
            </h2>
            <p className="text-muted-foreground max-w-md mb-2">
              You haven't listed any parking lots yet. Add your first lot to
              start earning revenue and helping drivers find parking in your
              area.
            </p>
            <ul className="text-sm text-muted-foreground mb-8 space-y-1">
              {[
                "Set your own pricing",
                "Manage availability in real-time",
                "Track bookings and revenue",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2 justify-center">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  {t}
                </li>
              ))}
            </ul>
            <Button
              variant="hero"
              size="lg"
              onClick={openCreate}
              data-ocid="partner-add-first"
            >
              <Plus className="h-4 w-4" />
              Add Your First Lot
            </Button>
          </div>
        ) : (
          <>
            {/* ── Stats row ─────────────────────────────────────────────── */}
            <div
              className="grid grid-cols-2 lg:grid-cols-4 gap-4"
              data-ocid="partner-stats"
            >
              <StatCard
                icon={Building2}
                label="Total Lots"
                value={String(totalLots)}
                sub="active locations"
                color="primary"
              />
              <StatCard
                icon={Users}
                label="Total Spots"
                value={String(totalSpots)}
                sub="across all lots"
                color="secondary"
              />
              <StatCard
                icon={Percent}
                label="Avg Occupancy"
                value={`${avgOccupancy}%`}
                sub="current utilization"
                color="emerald"
              />
              <StatCard
                icon={DollarSign}
                label="Est. Monthly Rev."
                value={`$${monthRevenue.toLocaleString("en-US", { maximumFractionDigits: 0 })}`}
                sub="based on current data"
                color="amber"
              />
            </div>

            {/* ── Chart + lot grid ───────────────────────────────────────── */}
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <OccupancyChart spots={spots} />
              </div>
              <div className="lg:col-span-2">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-primary" />
                    <h3 className="text-sm font-semibold text-foreground">
                      My Lots ({totalLots})
                    </h3>
                  </div>
                </div>
                <div
                  className="grid sm:grid-cols-2 gap-4"
                  data-ocid="partner-lots-grid"
                >
                  {spots.map((spot) => (
                    <LotCard
                      key={spot.id.toString()}
                      spot={spot}
                      onEdit={openEdit}
                      onToggle={handleToggle}
                      toggling={toggling}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* ── Bookings section ─────────────────────────────────────────── */}
            <div
              className="bg-card border border-border rounded-2xl p-6"
              data-ocid="partner-bookings"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-semibold text-foreground">
                    Recent Bookings
                  </h3>
                </div>
                {spots.length > 1 && (
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">
                      Filter by lot:
                    </span>
                    <div className="flex gap-1 flex-wrap">
                      {spots.map((s) => (
                        <button
                          type="button"
                          key={s.id.toString()}
                          onClick={() => setSelectedSpotId(s.id)}
                          className={cn(
                            "px-2.5 py-1 rounded-lg text-xs font-medium border transition-smooth",
                            selectedSpotId === s.id
                              ? "bg-primary/20 border-primary/40 text-primary"
                              : "bg-background border-border text-muted-foreground hover:text-foreground",
                          )}
                          data-ocid="bookings-lot-filter"
                        >
                          {s.name.length > 16
                            ? `${s.name.slice(0, 16)}…`
                            : s.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <BookingsSection spotId={selectedSpotId} />
            </div>
          </>
        )}
      </div>

      {/* ── Add / Edit Lot Modal ─────────────────────────────────────────────── */}
      <Modal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setStep(0);
        }}
        title={
          modalMode === "create" ? "Add New Parking Lot" : "Edit Parking Lot"
        }
        size="md"
      >
        <div data-ocid="lot-modal">
          <StepIndicator current={step} />

          {step === 0 && (
            <div className="space-y-4">
              <div>
                <FieldLabel htmlFor="lot-name">Lot Name *</FieldLabel>
                <input
                  id="lot-name"
                  type="text"
                  placeholder="e.g. Downtown Central Garage"
                  value={form.name}
                  onChange={(e) => handleField("name", e.target.value)}
                  className={inputClass(!!errors.name)}
                  data-ocid="lot-name-input"
                />
                {errors.name && (
                  <p className="text-xs text-destructive mt-1">{errors.name}</p>
                )}
              </div>
              <div>
                <FieldLabel htmlFor="lot-address">
                  Address / Description
                </FieldLabel>
                <input
                  id="lot-address"
                  type="text"
                  placeholder="123 Main St, New York, NY"
                  value={form.address}
                  onChange={(e) => handleField("address", e.target.value)}
                  className={inputClass()}
                  data-ocid="lot-address-input"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <FieldLabel htmlFor="lot-lat">Latitude *</FieldLabel>
                  <input
                    id="lot-lat"
                    type="number"
                    step="any"
                    placeholder="40.7128"
                    value={form.latitude}
                    onChange={(e) => handleField("latitude", e.target.value)}
                    className={inputClass(!!errors.latitude)}
                    data-ocid="lot-lat-input"
                  />
                  {errors.latitude && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.latitude}
                    </p>
                  )}
                </div>
                <div>
                  <FieldLabel htmlFor="lot-lng">Longitude *</FieldLabel>
                  <input
                    id="lot-lng"
                    type="number"
                    step="any"
                    placeholder="-74.0060"
                    value={form.longitude}
                    onChange={(e) => handleField("longitude", e.target.value)}
                    className={inputClass(!!errors.longitude)}
                    data-ocid="lot-lng-input"
                  />
                  {errors.longitude && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.longitude}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <FieldLabel htmlFor="lot-price">
                    Price per Hour ($) *
                  </FieldLabel>
                  <input
                    id="lot-price"
                    type="number"
                    min={0.5}
                    step={0.5}
                    placeholder="8.00"
                    value={form.pricePerHour}
                    onChange={(e) =>
                      handleField("pricePerHour", e.target.value)
                    }
                    className={inputClass(!!errors.pricePerHour)}
                    data-ocid="lot-price-input"
                  />
                  {errors.pricePerHour && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.pricePerHour}
                    </p>
                  )}
                </div>
                <div>
                  <FieldLabel htmlFor="lot-total">Total Spots *</FieldLabel>
                  <input
                    id="lot-total"
                    type="number"
                    min={1}
                    step={1}
                    placeholder="50"
                    value={form.totalSpots}
                    onChange={(e) => handleField("totalSpots", e.target.value)}
                    className={inputClass(!!errors.totalSpots)}
                    data-ocid="lot-total-input"
                  />
                  {errors.totalSpots && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.totalSpots}
                    </p>
                  )}
                </div>
              </div>
              {form.pricePerHour && form.totalSpots && (
                <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 flex items-center gap-3">
                  <TrendingUp className="h-5 w-5 text-primary shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Est. daily revenue at full capacity
                    </p>
                    <p className="text-xl font-bold font-display text-primary">
                      $
                      {(
                        Number(form.pricePerHour) *
                        Number(form.totalSpots) *
                        8
                      ).toLocaleString("en-US", { maximumFractionDigits: 0 })}
                      <span className="text-sm font-normal text-muted-foreground ml-1">
                        / day
                      </span>
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground mb-4">
                Select the amenities available at this parking lot.
              </p>
              <div className="grid grid-cols-2 gap-2">
                {AMENITY_OPTIONS.map(({ value, label, emoji }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => toggleAmenity(value)}
                    className={cn(
                      "flex items-center gap-2.5 px-3 py-3 rounded-xl text-sm font-medium border transition-smooth text-left",
                      form.amenities.includes(value)
                        ? "bg-primary/15 border-primary/40 text-primary"
                        : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-border/80",
                    )}
                    data-ocid="lot-amenity-toggle"
                  >
                    <span className="text-base">{emoji}</span>
                    {label}
                    {form.amenities.includes(value) && (
                      <CheckCircle2 className="h-3.5 w-3.5 ml-auto shrink-0 text-primary" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="bg-muted/30 border border-border rounded-xl p-4 space-y-3">
                <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-primary" />
                  {form.name}
                </h4>
                <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                  <div>
                    <span className="text-muted-foreground">Location</span>
                    <p className="text-foreground font-medium">
                      {Number(form.latitude).toFixed(4)},{" "}
                      {Number(form.longitude).toFixed(4)}
                    </p>
                  </div>
                  {form.address && (
                    <div>
                      <span className="text-muted-foreground">Address</span>
                      <p className="text-foreground font-medium">
                        {form.address}
                      </p>
                    </div>
                  )}
                  <div>
                    <span className="text-muted-foreground">Price / hr</span>
                    <p className="text-primary font-bold">
                      ${form.pricePerHour}
                    </p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Total Spots</span>
                    <p className="text-foreground font-bold">
                      {form.totalSpots}
                    </p>
                  </div>
                </div>
                {form.amenities.length > 0 && (
                  <div>
                    <span className="text-xs text-muted-foreground">
                      Amenities
                    </span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {form.amenities.map((a) => {
                        const opt = AMENITY_OPTIONS.find((o) => o.value === a);
                        return (
                          <span
                            key={a}
                            className="px-2 py-0.5 bg-primary/10 border border-primary/20 rounded-md text-xs text-primary font-medium"
                          >
                            {opt?.emoji} {opt?.label}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex gap-3 mt-6">
            {step > 0 && (
              <Button
                variant="ghost"
                size="md"
                onClick={handleBack}
                className="gap-1"
                data-ocid="modal-back"
              >
                <ChevronLeft className="h-4 w-4" />
                Back
              </Button>
            )}
            <div className="flex-1" />
            {step < STEPS.length - 1 ? (
              <Button
                variant="hero"
                size="md"
                onClick={handleNext}
                className="gap-1"
                data-ocid="modal-next"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                variant="hero"
                size="md"
                loading={creating || updating}
                onClick={handleSubmit}
                data-ocid="modal-submit"
              >
                {modalMode === "create" ? "Create Lot" : "Save Changes"}
              </Button>
            )}
          </div>
        </div>
      </Modal>
    </Layout>
  );
}
