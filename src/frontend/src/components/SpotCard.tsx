import { cn } from "@/lib/utils";
import {
  Accessibility,
  Car,
  Clock,
  MapPin,
  Shield,
  Star,
  Zap,
} from "lucide-react";
import type { ParkingSpot } from "../types";
import { Amenity } from "../types";
import { AvailabilityBadge } from "./ui/ParkBadge";
import { Button } from "./ui/ParkButton";

interface SpotCardProps {
  spot: ParkingSpot;
  onReserve?: (spot: ParkingSpot) => void;
  onViewDetails?: (spot: ParkingSpot) => void;
  className?: string;
  compact?: boolean;
}

const amenityIcons: Record<Amenity, { icon: typeof Car; label: string }> = {
  [Amenity.covered]: { icon: Car, label: "Covered" },
  [Amenity.security]: { icon: Shield, label: "Security" },
  [Amenity.evCharging]: { icon: Zap, label: "EV Charging" },
  [Amenity.valetParking]: { icon: Star, label: "Valet" },
  [Amenity.twentyFourHours]: { icon: Clock, label: "24/7" },
  [Amenity.handicapped]: { icon: Accessibility, label: "Accessible" },
};

export function PriceDisplay({
  price,
  className,
}: { price: number; className?: string }) {
  return (
    <div className={cn("flex items-baseline gap-0.5", className)}>
      <span className="text-xs text-muted-foreground">$</span>
      <span className="text-xl font-bold font-display text-foreground">
        {price.toFixed(0)}
      </span>
      <span className="text-xs text-muted-foreground">/hr</span>
    </div>
  );
}

export function SpotCard({
  spot,
  onReserve,
  onViewDetails,
  className,
  compact = false,
}: SpotCardProps) {
  const isAvailable = spot.status === "available" && spot.isActive;
  const availPct =
    spot.totalSpots > 0n
      ? Number((spot.availableSpots * 100n) / spot.totalSpots)
      : 0;

  return (
    <article
      className={cn(
        "group relative bg-card border border-border rounded-2xl overflow-hidden transition-smooth",
        "hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10",
        !isAvailable && "opacity-75",
        className,
      )}
      data-ocid="spot-card"
    >
      {/* Gradient accent line */}
      <div
        className={cn(
          "absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-smooth",
          isAvailable && "opacity-100",
        )}
      />

      <div className={cn("p-5", compact && "p-4")}>
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold font-display text-foreground truncate text-sm leading-tight">
              {spot.name}
            </h3>
            <div className="flex items-center gap-1 mt-1 text-muted-foreground">
              <MapPin className="h-3 w-3 shrink-0" />
              <span className="text-xs truncate">
                {spot.latitude.toFixed(4)}, {spot.longitude.toFixed(4)}
              </span>
            </div>
          </div>
          <AvailabilityBadge status={spot.status} />
        </div>

        {/* Price + spots */}
        <div className="flex items-center justify-between mb-3">
          <PriceDisplay price={spot.pricePerHour} />
          <div className="text-right">
            <p className="text-sm font-semibold text-foreground">
              {spot.availableSpots.toString()}/{spot.totalSpots.toString()}
            </p>
            <p className="text-xs text-muted-foreground">spots open</p>
          </div>
        </div>

        {/* Availability bar */}
        {!compact && (
          <div className="mb-3">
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
        )}

        {/* Amenities */}
        {spot.amenities.length > 0 && !compact && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {spot.amenities.slice(0, 4).map((amenity) => {
              const { icon: Icon, label } = amenityIcons[amenity];
              return (
                <span
                  key={amenity}
                  title={label}
                  className="flex items-center gap-1 px-2 py-0.5 bg-muted/60 rounded-md text-xs text-muted-foreground"
                >
                  <Icon className="h-3 w-3" />
                  {label}
                </span>
              );
            })}
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          {onViewDetails && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onViewDetails(spot)}
              className="flex-1 text-xs"
              data-ocid="spot-view-details"
            >
              Details
            </Button>
          )}
          {onReserve && (
            <Button
              variant={isAvailable ? "primary" : "secondary"}
              size="sm"
              onClick={() => onReserve(spot)}
              disabled={!isAvailable}
              className="flex-1 text-xs"
              data-ocid="spot-reserve"
            >
              {isAvailable ? "Reserve" : "Unavailable"}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
