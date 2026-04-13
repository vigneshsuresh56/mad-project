import { c as createLucideIcon, j as jsxRuntimeExports, f as cn, R as ReservationStatus, A as AvailabilityStatus } from "./index-CZsWODdB.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode);
const variantClasses = {
  available: "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30",
  occupied: "bg-red-500/20 text-red-400 border border-red-500/30",
  maintenance: "bg-amber-500/20 text-amber-400 border border-amber-500/30",
  active: "bg-primary/20 text-primary border border-primary/30",
  confirmed: "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30",
  pending: "bg-amber-500/20 text-amber-400 border border-amber-500/30",
  cancelled: "bg-red-500/20 text-red-400 border border-red-500/30",
  completed: "bg-secondary/20 text-secondary border border-secondary/30",
  default: "bg-muted text-muted-foreground border border-border"
};
function Badge({
  variant = "default",
  children,
  className,
  pulse
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold",
        variantClasses[variant],
        className
      ),
      children: [
        pulse && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: cn("h-1.5 w-1.5 rounded-full animate-pulse", {
              "bg-emerald-400": variant === "available" || variant === "confirmed",
              "bg-red-400": variant === "occupied" || variant === "cancelled",
              "bg-amber-400": variant === "maintenance" || variant === "pending",
              "bg-primary": variant === "active",
              "bg-secondary": variant === "completed",
              "bg-muted-foreground": variant === "default"
            })
          }
        ),
        children
      ]
    }
  );
}
function AvailabilityBadge({ status }) {
  const map = {
    [AvailabilityStatus.available]: {
      variant: "available",
      label: "Available"
    },
    [AvailabilityStatus.occupied]: { variant: "occupied", label: "Full" },
    [AvailabilityStatus.maintenance]: {
      variant: "maintenance",
      label: "Maintenance"
    }
  };
  const { variant, label } = map[status];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant, pulse: status === AvailabilityStatus.available, children: label });
}
function ReservationBadge({ status }) {
  const map = {
    [ReservationStatus.active]: { variant: "active", label: "Active" },
    [ReservationStatus.confirmed]: { variant: "confirmed", label: "Confirmed" },
    [ReservationStatus.pending]: { variant: "pending", label: "Pending" },
    [ReservationStatus.cancelled]: { variant: "cancelled", label: "Cancelled" },
    [ReservationStatus.completed]: { variant: "completed", label: "Completed" }
  };
  const { variant, label } = map[status];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant, children: label });
}
export {
  AvailabilityBadge as A,
  Badge as B,
  CircleCheck as C,
  ReservationBadge as R,
  Clock as a
};
