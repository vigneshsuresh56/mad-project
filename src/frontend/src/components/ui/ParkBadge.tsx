import { cn } from "@/lib/utils";
import { AvailabilityStatus, ReservationStatus } from "../../types";

type BadgeVariant =
  | "available"
  | "occupied"
  | "maintenance"
  | "active"
  | "confirmed"
  | "pending"
  | "cancelled"
  | "completed"
  | "default";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
  pulse?: boolean;
}

const variantClasses: Record<BadgeVariant, string> = {
  available: "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30",
  occupied: "bg-red-500/20 text-red-400 border border-red-500/30",
  maintenance: "bg-amber-500/20 text-amber-400 border border-amber-500/30",
  active: "bg-primary/20 text-primary border border-primary/30",
  confirmed: "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30",
  pending: "bg-amber-500/20 text-amber-400 border border-amber-500/30",
  cancelled: "bg-red-500/20 text-red-400 border border-red-500/30",
  completed: "bg-secondary/20 text-secondary border border-secondary/30",
  default: "bg-muted text-muted-foreground border border-border",
};

export function Badge({
  variant = "default",
  children,
  className,
  pulse,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold",
        variantClasses[variant],
        className,
      )}
    >
      {pulse && (
        <span
          className={cn("h-1.5 w-1.5 rounded-full animate-pulse", {
            "bg-emerald-400":
              variant === "available" || variant === "confirmed",
            "bg-red-400": variant === "occupied" || variant === "cancelled",
            "bg-amber-400": variant === "maintenance" || variant === "pending",
            "bg-primary": variant === "active",
            "bg-secondary": variant === "completed",
            "bg-muted-foreground": variant === "default",
          })}
        />
      )}
      {children}
    </span>
  );
}

export function AvailabilityBadge({ status }: { status: AvailabilityStatus }) {
  const map: Record<
    AvailabilityStatus,
    { variant: BadgeVariant; label: string }
  > = {
    [AvailabilityStatus.available]: {
      variant: "available",
      label: "Available",
    },
    [AvailabilityStatus.occupied]: { variant: "occupied", label: "Full" },
    [AvailabilityStatus.maintenance]: {
      variant: "maintenance",
      label: "Maintenance",
    },
  };
  const { variant, label } = map[status];
  return (
    <Badge variant={variant} pulse={status === AvailabilityStatus.available}>
      {label}
    </Badge>
  );
}

export function ReservationBadge({ status }: { status: ReservationStatus }) {
  const map: Record<
    ReservationStatus,
    { variant: BadgeVariant; label: string }
  > = {
    [ReservationStatus.active]: { variant: "active", label: "Active" },
    [ReservationStatus.confirmed]: { variant: "confirmed", label: "Confirmed" },
    [ReservationStatus.pending]: { variant: "pending", label: "Pending" },
    [ReservationStatus.cancelled]: { variant: "cancelled", label: "Cancelled" },
    [ReservationStatus.completed]: { variant: "completed", label: "Completed" },
  };
  const { variant, label } = map[status];
  return <Badge variant={variant}>{label}</Badge>;
}
