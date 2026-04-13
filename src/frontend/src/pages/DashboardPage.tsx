import { Link, useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  CreditCard,
  History,
  MapPin,
  QrCode,
  Sparkles,
  TrendingUp,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { PageLoader } from "../components/ui/LoadingSpinner";
import { Modal } from "../components/ui/Modal";
import { Badge, ReservationBadge } from "../components/ui/ParkBadge";
import { Button } from "../components/ui/ParkButton";
import { useAuth } from "../hooks/useAuth";
import {
  useCancelReservation,
  useConfirmReservation,
  useMyReservations,
} from "../hooks/useReservations";
import type { Reservation } from "../types";
import { ReservationStatus, UserRole } from "../types";

// ─── QR CODE PLACEHOLDER ────────────────────────────────────────────────────

function QrCodeDisplay({ reservationId }: { reservationId: bigint }) {
  // Generate a deterministic pseudo-QR pattern from the reservation ID
  const seed = Number(reservationId % 64n);
  const cells = useMemo(() => {
    const grid: boolean[] = [];
    for (let i = 0; i < 169; i++) {
      const x = i % 13;
      const y = Math.floor(i / 13);
      // Finder patterns at corners
      const inFinder =
        (x < 3 && y < 3) ||
        (x > 9 && y < 3) ||
        (x < 3 && y > 9) ||
        (x === 1 && y >= 1 && y <= 5) ||
        (x === 5 && y >= 1 && y <= 5);
      grid.push(inFinder ? true : (seed + i * 7 + x * 3 + y * 11) % 3 !== 0);
    }
    return grid;
  }, [seed]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="p-4 bg-white rounded-2xl shadow-inner">
        <div
          className="grid gap-0.5"
          style={{ gridTemplateColumns: "repeat(13, 1fr)", width: 156 }}
          aria-label="QR code"
        >
          {cells.map((filled, i) => (
            <div
              // biome-ignore lint/suspicious/noArrayIndexKey: static grid
              key={i}
              className={`h-3 w-3 rounded-[1px] ${filled ? "bg-gray-900" : "bg-white"}`}
            />
          ))}
        </div>
      </div>
      <p className="text-xs text-muted-foreground font-mono">
        RES-{reservationId.toString().padStart(8, "0")}
      </p>
    </div>
  );
}

// ─── COUNTDOWN TIMER ────────────────────────────────────────────────────────

function useCountdown(endTimeMs: number) {
  const [remaining, setRemaining] = useState(() =>
    Math.max(0, endTimeMs - Date.now()),
  );

  useEffect(() => {
    if (remaining <= 0) return;
    const id = setInterval(() => {
      const r = Math.max(0, endTimeMs - Date.now());
      setRemaining(r);
    }, 1000);
    return () => clearInterval(id);
  }, [endTimeMs, remaining]);

  const hours = Math.floor(remaining / 3_600_000);
  const minutes = Math.floor((remaining % 3_600_000) / 60_000);
  const seconds = Math.floor((remaining % 60_000) / 1_000);
  const expired = remaining <= 0;

  return { hours, minutes, seconds, expired };
}

function CountdownBadge({ endTimeMs }: { endTimeMs: number }) {
  const { hours, minutes, seconds, expired } = useCountdown(endTimeMs);
  if (expired)
    return <span className="text-xs text-muted-foreground">Expired</span>;
  return (
    <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-primary pulse-subtle">
      <Zap className="h-3 w-3" />
      {hours > 0 && `${hours}h `}
      {String(minutes).padStart(2, "0")}m {String(seconds).padStart(2, "0")}s
    </span>
  );
}

// ─── STAT CARD ───────────────────────────────────────────────────────────────

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  accent?: "emerald" | "gold" | "primary" | "secondary";
  index: number;
}

const accentStyles = {
  emerald:
    "from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 text-emerald-400",
  gold: "from-amber-500/20 to-amber-500/5 border-amber-500/30 text-amber-400",
  primary: "from-primary/20 to-primary/5 border-primary/30 text-primary",
  secondary:
    "from-secondary/20 to-secondary/5 border-secondary/30 text-secondary",
};

function StatCard({
  label,
  value,
  icon,
  accent = "primary",
  index,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className={`relative overflow-hidden p-5 rounded-2xl border bg-gradient-to-br ${accentStyles[accent]}`}
      data-ocid={`stat-card-${label.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-2xl font-bold font-display text-foreground">
            {value}
          </p>
          <p className="text-xs text-muted-foreground mt-1">{label}</p>
        </div>
        <div className="opacity-80">{icon}</div>
      </div>
    </motion.div>
  );
}

// ─── RESERVATION CARD ────────────────────────────────────────────────────────

interface ReservationCardProps {
  res: Reservation;
  onCancel: (id: bigint) => void;
  onViewQr: (res: Reservation) => void;
  onConfirm: (id: bigint) => void;
  isConfirming: boolean;
  confirmedId: bigint | null;
  index: number;
}

function ReservationCard({
  res,
  onCancel,
  onViewQr,
  onConfirm,
  isConfirming,
  confirmedId,
  index,
}: ReservationCardProps) {
  const start = new Date(Number(res.startTime / 1_000_000n));
  const end = new Date(Number(res.endTime / 1_000_000n));
  const endMs = Number(res.endTime / 1_000_000n);

  const isActive = res.status === ReservationStatus.active;
  const isPending = res.status === ReservationStatus.pending;
  const isConfirmed = res.status === ReservationStatus.confirmed;
  const canCancel = isActive || isPending || isConfirmed;
  const justConfirmed = confirmedId === res.id;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.06, duration: 0.35 }}
      className={`relative overflow-hidden rounded-2xl border transition-smooth cursor-pointer group ${
        isActive
          ? "bg-gradient-to-br from-emerald-500/10 via-card to-card border-emerald-500/30 hover:border-emerald-500/50"
          : isPending
            ? "bg-gradient-to-br from-amber-500/10 via-card to-card border-amber-500/30 hover:border-amber-500/50"
            : "bg-card border-border hover:border-primary/30"
      }`}
      onClick={() => (isActive || isConfirmed) && onViewQr(res)}
      data-ocid="reservation-card"
    >
      {/* Glow strip top */}
      {isActive && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />
      )}
      {isPending && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
      )}

      <div className="p-5 space-y-4">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                isActive
                  ? "bg-emerald-500/20"
                  : isPending
                    ? "bg-amber-500/20"
                    : "bg-primary/10"
              }`}
            >
              <Car
                className={`h-5 w-5 ${
                  isActive
                    ? "text-emerald-400"
                    : isPending
                      ? "text-amber-400"
                      : "text-primary"
                }`}
              />
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-sm font-display text-foreground truncate">
                Spot #{res.spotId.toString()}
              </p>
              <p className="text-xs text-muted-foreground">
                #{res.id.toString().padStart(6, "0")}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1.5 shrink-0">
            <ReservationBadge status={res.status} />
            {(isActive || isConfirmed) && (
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <QrCode className="h-3 w-3" />
                Tap for QR
              </span>
            )}
          </div>
        </div>

        {/* Time info */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-primary/60" />
            <span>
              {start.toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5 shrink-0 text-primary/60" />
            <span>
              {start.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
              {" – "}
              {end.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
        </div>

        {/* Countdown for active */}
        {isActive && (
          <div className="px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between">
            <span className="text-xs text-emerald-400/80">Time remaining</span>
            <CountdownBadge endTimeMs={endMs} />
          </div>
        )}

        {/* Divider + footer */}
        <div className="flex items-center justify-between pt-3 border-t border-border/60">
          <span className="font-bold text-foreground tabular-nums">
            ${res.totalPrice.toFixed(2)}
          </span>
          <div
            className="flex items-center gap-2"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
          >
            {isPending &&
              (justConfirmed ? (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Confirmed!
                </motion.span>
              ) : (
                <Button
                  variant="hero"
                  size="sm"
                  loading={isConfirming}
                  onClick={() => onConfirm(res.id)}
                  data-ocid="reservation-confirm"
                >
                  <CreditCard className="h-3.5 w-3.5" />
                  Confirm Payment
                </Button>
              ))}
            {canCancel && !justConfirmed && (
              <Button
                variant="danger"
                size="sm"
                onClick={() => onCancel(res.id)}
                data-ocid="reservation-cancel"
              >
                <X className="h-3.5 w-3.5" />
                Cancel
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── HISTORY TABLE ROW ───────────────────────────────────────────────────────

function HistoryRow({ res, index }: { res: Reservation; index: number }) {
  const start = new Date(Number(res.startTime / 1_000_000n));
  const end = new Date(Number(res.endTime / 1_000_000n));
  const isCompleted = res.status === ReservationStatus.completed;
  return (
    <motion.tr
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="border-b border-border/40 hover:bg-muted/20 transition-smooth"
      data-ocid="history-row"
    >
      <td className="py-3 px-4 text-xs font-mono text-muted-foreground">
        #{res.id.toString().padStart(6, "0")}
      </td>
      <td className="py-3 px-4 text-sm text-foreground">
        Spot #{res.spotId.toString()}
      </td>
      <td className="py-3 px-4 text-xs text-muted-foreground">
        {start.toLocaleDateString(undefined, {
          month: "short",
          day: "numeric",
          year: "numeric",
        })}
      </td>
      <td className="py-3 px-4 text-xs text-muted-foreground">
        {start.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        {" – "}
        {end.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
      </td>
      <td className="py-3 px-4 text-sm font-semibold text-foreground tabular-nums text-right">
        ${res.totalPrice.toFixed(2)}
      </td>
      <td className="py-3 px-4 text-right">
        <Badge variant={isCompleted ? "completed" : "cancelled"}>
          {isCompleted ? "Completed" : "Cancelled"}
        </Badge>
      </td>
    </motion.tr>
  );
}

// ─── EMPTY STATE ─────────────────────────────────────────────────────────────

function EmptySection({ message }: { message: string }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-10 text-center rounded-2xl border border-dashed border-border/60 bg-muted/10"
      data-ocid="section-empty"
    >
      <Car className="h-8 w-8 text-muted-foreground/30 mb-3" />
      <p className="text-sm text-muted-foreground">{message}</p>
      <Link to="/map" className="mt-3">
        <Button variant="ghost" size="sm" data-ocid="empty-find-parking">
          <MapPin className="h-3.5 w-3.5" />
          Find Parking
        </Button>
      </Link>
    </div>
  );
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const {
    isAuthenticated,
    isLoading: authLoading,
    login,
    principal,
    userRole,
  } = useAuth();
  const navigate = useNavigate();

  const { data: reservations = [], isLoading } = useMyReservations();
  const { mutate: cancelReservation } = useCancelReservation();
  const { mutate: confirmReservation, isPending: confirming } =
    useConfirmReservation();

  const [qrRes, setQrRes] = useState<Reservation | null>(null);
  const [confirmedId, setConfirmedId] = useState<bigint | null>(null);
  const [confirmingId, setConfirmingId] = useState<bigint | null>(null);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate({ to: "/login" });
    }
  }, [isAuthenticated, authLoading, navigate]);

  const handleCancel = useCallback(
    (id: bigint) => {
      cancelReservation(id, {
        onSuccess: () => toast.success("Reservation cancelled successfully."),
        onError: () =>
          toast.error("Failed to cancel reservation. Please try again."),
      });
    },
    [cancelReservation],
  );

  const handleConfirm = useCallback(
    (id: bigint) => {
      setConfirmingId(id);
      confirmReservation(
        { reservationId: id, paymentIntentId: `mock_pi_${Date.now()}` },
        {
          onSuccess: () => {
            setConfirmedId(id);
            setConfirmingId(null);
            toast.success("Payment confirmed! Your spot is reserved.");
          },
          onError: () => {
            setConfirmingId(null);
            toast.error("Payment confirmation failed. Please try again.");
          },
        },
      );
    },
    [confirmReservation],
  );

  // ── Auth guard
  if (authLoading) {
    return <PageLoader />;
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-5 p-8 rounded-2xl border border-border/60 bg-card max-w-sm w-full mx-4"
        >
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <AlertCircle className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-bold font-display text-foreground">
              Sign in Required
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Please sign in to view your parking reservations.
            </p>
          </div>
          <Button
            variant="hero"
            size="lg"
            onClick={login}
            className="w-full"
            data-ocid="dashboard-login"
          >
            Sign in with Internet Identity
          </Button>
        </motion.div>
      </div>
    );
  }

  // ── Derived data
  const shortPrincipal = principal ? `${principal.slice(0, 8)}…` : "—";
  const activeNow = reservations.filter(
    (r) => r.status === ReservationStatus.active,
  );
  const upcoming = reservations.filter(
    (r) =>
      r.status === ReservationStatus.pending ||
      r.status === ReservationStatus.confirmed,
  );
  const history = reservations.filter(
    (r) =>
      r.status === ReservationStatus.completed ||
      r.status === ReservationStatus.cancelled,
  );
  const amountSaved = history
    .filter((r) => r.status === ReservationStatus.completed)
    .reduce((sum, r) => sum + r.totalPrice * 0.12, 0); // 12% mock savings

  const stats: StatCardProps[] = [
    {
      label: "Total Reservations",
      value: reservations.length,
      icon: <Car className="h-5 w-5" />,
      accent: "primary",
      index: 0,
    },
    {
      label: "Active Now",
      value: activeNow.length,
      icon: <Zap className="h-5 w-5" />,
      accent: "emerald",
      index: 1,
    },
    {
      label: "Upcoming",
      value: upcoming.length,
      icon: <Calendar className="h-5 w-5" />,
      accent: "gold",
      index: 2,
    },
    {
      label: "Amount Saved",
      value: `$${amountSaved.toFixed(2)}`,
      icon: <TrendingUp className="h-5 w-5" />,
      accent: "secondary",
      index: 3,
    },
  ];

  return (
    <Layout>
      <div className="space-y-10 pb-12" data-ocid="dashboard-page">
        {/* ── Welcome Banner */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/15 via-card to-secondary/10 p-6 md:p-8"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none" />
          <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-4 w-4 text-accent" />
                <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                  Welcome back
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold font-display text-foreground">
                Dashboard
              </h1>
              <p className="text-sm text-muted-foreground mt-1 font-mono">
                {shortPrincipal}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge
                variant={
                  userRole === UserRole.admin
                    ? "active"
                    : userRole === UserRole.user
                      ? "confirmed"
                      : "default"
                }
                pulse={userRole === UserRole.admin}
              >
                {userRole === UserRole.admin
                  ? "Admin"
                  : userRole === UserRole.user
                    ? "User"
                    : "Guest"}
              </Badge>
              <Link to="/map">
                <Button
                  variant="hero"
                  size="sm"
                  data-ocid="dashboard-find-parking"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  Find Parking
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* ── Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>

        {/* ── Loading state */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="text-center space-y-4">
              <div className="h-10 w-10 rounded-full border-2 border-primary border-t-transparent animate-spin mx-auto" />
              <p className="text-sm text-muted-foreground">
                Loading your reservations…
              </p>
            </div>
          </div>
        ) : reservations.length === 0 ? (
          // ── Full empty state
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-24 text-center"
            data-ocid="dashboard-empty"
          >
            <div className="relative mb-6">
              <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
                <Car className="h-10 w-10 text-primary/60" />
              </div>
              <div className="absolute -top-1 -right-1 h-6 w-6 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center">
                <span className="text-accent text-xs">0</span>
              </div>
            </div>
            <h3 className="text-lg font-bold font-display text-foreground">
              No reservations yet
            </h3>
            <p className="text-sm text-muted-foreground mt-2 max-w-xs">
              Find and reserve a parking spot near you. Secure, fast, and always
              available.
            </p>
            <Link to="/map" className="mt-6">
              <Button variant="hero" size="lg" data-ocid="dashboard-cta">
                <MapPin className="h-4 w-4" />
                Browse Parking Spots
              </Button>
            </Link>
          </motion.div>
        ) : (
          <div className="space-y-10">
            {/* ── Active Reservations */}
            <section data-ocid="section-active">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-8 w-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                  <Zap className="h-4 w-4 text-emerald-400" />
                </div>
                <h2 className="text-base font-bold font-display text-foreground">
                  Active Now
                </h2>
                {activeNow.length > 0 && (
                  <Badge variant="active" pulse>
                    {activeNow.length}
                  </Badge>
                )}
              </div>
              {activeNow.length === 0 ? (
                <EmptySection message="No active reservations right now." />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {activeNow.map((r, i) => (
                    <ReservationCard
                      key={r.id.toString()}
                      res={r}
                      index={i}
                      onCancel={handleCancel}
                      onViewQr={setQrRes}
                      onConfirm={handleConfirm}
                      isConfirming={confirmingId === r.id && confirming}
                      confirmedId={confirmedId}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* ── Upcoming Reservations */}
            <section data-ocid="section-upcoming">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-8 w-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
                  <Calendar className="h-4 w-4 text-amber-400" />
                </div>
                <h2 className="text-base font-bold font-display text-foreground">
                  Upcoming
                </h2>
                {upcoming.length > 0 && (
                  <Badge variant="pending">{upcoming.length}</Badge>
                )}
              </div>
              {upcoming.length === 0 ? (
                <EmptySection message="No upcoming reservations. Book a spot in advance." />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {upcoming.map((r, i) => (
                    <ReservationCard
                      key={r.id.toString()}
                      res={r}
                      index={i}
                      onCancel={handleCancel}
                      onViewQr={setQrRes}
                      onConfirm={handleConfirm}
                      isConfirming={confirmingId === r.id && confirming}
                      confirmedId={confirmedId}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* ── Reservation History */}
            <section data-ocid="section-history">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-8 w-8 rounded-lg bg-secondary/20 flex items-center justify-center">
                  <History className="h-4 w-4 text-secondary" />
                </div>
                <h2 className="text-base font-bold font-display text-foreground">
                  History
                </h2>
                {history.length > 0 && (
                  <Badge variant="completed">{history.length}</Badge>
                )}
              </div>
              {history.length === 0 ? (
                <EmptySection message="Your completed and cancelled reservations will appear here." />
              ) : (
                <div className="rounded-2xl border border-border overflow-hidden bg-card">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm" data-ocid="history-table">
                      <thead>
                        <tr className="border-b border-border bg-muted/30">
                          <th className="py-3 px-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            ID
                          </th>
                          <th className="py-3 px-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Spot
                          </th>
                          <th className="py-3 px-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Date
                          </th>
                          <th className="py-3 px-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Time
                          </th>
                          <th className="py-3 px-4 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Total
                          </th>
                          <th className="py-3 px-4 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <AnimatePresence>
                          {history.map((r, i) => (
                            <HistoryRow
                              key={r.id.toString()}
                              res={r}
                              index={i}
                            />
                          ))}
                        </AnimatePresence>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </section>
          </div>
        )}
      </div>

      {/* ── QR Code Modal */}
      <Modal
        open={!!qrRes}
        onClose={() => setQrRes(null)}
        title="Parking Pass"
        size="sm"
      >
        {qrRes && (
          <div className="space-y-5" data-ocid="qr-modal-content">
            <div className="flex flex-col items-center gap-1">
              <p className="text-sm text-muted-foreground">
                Show this code at the parking entrance
              </p>
            </div>
            <QrCodeDisplay reservationId={qrRes.id} />
            <div className="rounded-xl border border-border/60 bg-muted/20 p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Spot</span>
                <span className="font-semibold text-foreground">
                  #{qrRes.spotId.toString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Check-in</span>
                <span className="font-semibold text-foreground">
                  {new Date(
                    Number(qrRes.startTime / 1_000_000n),
                  ).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Check-out</span>
                <span className="font-semibold text-foreground">
                  {new Date(
                    Number(qrRes.endTime / 1_000_000n),
                  ).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
              <div className="flex justify-between border-t border-border/40 pt-2 mt-2">
                <span className="text-muted-foreground">Status</span>
                <ReservationBadge status={qrRes.status} />
              </div>
            </div>
          </div>
        )}
      </Modal>
    </Layout>
  );
}
