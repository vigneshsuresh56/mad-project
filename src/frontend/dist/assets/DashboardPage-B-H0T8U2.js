import { c as createLucideIcon, u as useAuth, d as useNavigate, r as reactExports, j as jsxRuntimeExports, P as PageLoader, B as Button, R as ReservationStatus, L as Layout, U as UserRole, a as Link, M as MapPin, X } from "./index-CZsWODdB.js";
import { u as ue, C as Calendar, M as Modal } from "./Modal-CiaM3tbu.js";
import { B as Badge, R as ReservationBadge, a as Clock, C as CircleCheck } from "./ParkBadge-D8VvZapN.js";
import { a as useMyReservations, b as useCancelReservation, c as useConfirmReservation, A as AnimatePresence } from "./useReservations-BMUZham5.js";
import { m as motion, C as Car } from "./proxy-DnL7D20n.js";
import { Z as Zap } from "./zap-oulNvzdi.js";
import { T as TrendingUp, S as Sparkles } from "./trending-up-HyZffpMO.js";
import { Q as QrCode } from "./qr-code-B9J71WF0.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
];
const History = createLucideIcon("history", __iconNode);
function QrCodeDisplay({ reservationId }) {
  const seed = Number(reservationId % 64n);
  const cells = reactExports.useMemo(() => {
    const grid = [];
    for (let i = 0; i < 169; i++) {
      const x = i % 13;
      const y = Math.floor(i / 13);
      const inFinder = x < 3 && y < 3 || x > 9 && y < 3 || x < 3 && y > 9 || x === 1 && y >= 1 && y <= 5 || x === 5 && y >= 1 && y <= 5;
      grid.push(inFinder ? true : (seed + i * 7 + x * 3 + y * 11) % 3 !== 0);
    }
    return grid;
  }, [seed]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 bg-white rounded-2xl shadow-inner", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid gap-0.5",
        style: { gridTemplateColumns: "repeat(13, 1fr)", width: 156 },
        "aria-label": "QR code",
        children: cells.map((filled, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `h-3 w-3 rounded-[1px] ${filled ? "bg-gray-900" : "bg-white"}`
          },
          i
        ))
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-mono", children: [
      "RES-",
      reservationId.toString().padStart(8, "0")
    ] })
  ] });
}
function useCountdown(endTimeMs) {
  const [remaining, setRemaining] = reactExports.useState(
    () => Math.max(0, endTimeMs - Date.now())
  );
  reactExports.useEffect(() => {
    if (remaining <= 0) return;
    const id = setInterval(() => {
      const r = Math.max(0, endTimeMs - Date.now());
      setRemaining(r);
    }, 1e3);
    return () => clearInterval(id);
  }, [endTimeMs, remaining]);
  const hours = Math.floor(remaining / 36e5);
  const minutes = Math.floor(remaining % 36e5 / 6e4);
  const seconds = Math.floor(remaining % 6e4 / 1e3);
  const expired = remaining <= 0;
  return { hours, minutes, seconds, expired };
}
function CountdownBadge({ endTimeMs }) {
  const { hours, minutes, seconds, expired } = useCountdown(endTimeMs);
  if (expired)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Expired" });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-xs font-mono font-semibold text-primary pulse-subtle", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-3 w-3" }),
    hours > 0 && `${hours}h `,
    String(minutes).padStart(2, "0"),
    "m ",
    String(seconds).padStart(2, "0"),
    "s"
  ] });
}
const accentStyles = {
  emerald: "from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 text-emerald-400",
  gold: "from-amber-500/20 to-amber-500/5 border-amber-500/30 text-amber-400",
  primary: "from-primary/20 to-primary/5 border-primary/30 text-primary",
  secondary: "from-secondary/20 to-secondary/5 border-secondary/30 text-secondary"
};
function StatCard({
  label,
  value,
  icon,
  accent = "primary",
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.08, duration: 0.4 },
      className: `relative overflow-hidden p-5 rounded-2xl border bg-gradient-to-br ${accentStyles[accent]}`,
      "data-ocid": `stat-card-${label.toLowerCase().replace(/\s+/g, "-")}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display text-foreground", children: value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: label })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "opacity-80", children: icon })
      ] })
    }
  );
}
function ReservationCard({
  res,
  onCancel,
  onViewQr,
  onConfirm,
  isConfirming,
  confirmedId,
  index
}) {
  const start = new Date(Number(res.startTime / 1000000n));
  const end = new Date(Number(res.endTime / 1000000n));
  const endMs = Number(res.endTime / 1000000n);
  const isActive = res.status === ReservationStatus.active;
  const isPending = res.status === ReservationStatus.pending;
  const isConfirmed = res.status === ReservationStatus.confirmed;
  const canCancel = isActive || isPending || isConfirmed;
  const justConfirmed = confirmedId === res.id;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.97 },
      animate: { opacity: 1, scale: 1 },
      transition: { delay: index * 0.06, duration: 0.35 },
      className: `relative overflow-hidden rounded-2xl border transition-smooth cursor-pointer group ${isActive ? "bg-gradient-to-br from-emerald-500/10 via-card to-card border-emerald-500/30 hover:border-emerald-500/50" : isPending ? "bg-gradient-to-br from-amber-500/10 via-card to-card border-amber-500/30 hover:border-amber-500/50" : "bg-card border-border hover:border-primary/30"}`,
      onClick: () => (isActive || isConfirmed) && onViewQr(res),
      "data-ocid": "reservation-card",
      children: [
        isActive && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent" }),
        isPending && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${isActive ? "bg-emerald-500/20" : isPending ? "bg-amber-500/20" : "bg-primary/10"}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Car,
                    {
                      className: `h-5 w-5 ${isActive ? "text-emerald-400" : isPending ? "text-amber-400" : "text-primary"}`
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold text-sm font-display text-foreground truncate", children: [
                  "Spot #",
                  res.spotId.toString()
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  "#",
                  res.id.toString().padStart(6, "0")
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1.5 shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ReservationBadge, { status: res.status }),
              (isActive || isConfirmed) && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "h-3 w-3" }),
                "Tap for QR"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3.5 w-3.5 shrink-0 text-primary/60" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: start.toLocaleDateString(void 0, {
                month: "short",
                day: "numeric"
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3.5 w-3.5 shrink-0 text-primary/60" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                start.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit"
                }),
                " – ",
                end.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit"
                })
              ] })
            ] })
          ] }),
          isActive && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-emerald-400/80", children: "Time remaining" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CountdownBadge, { endTimeMs: endMs })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-3 border-t border-border/60", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-foreground tabular-nums", children: [
              "$",
              res.totalPrice.toFixed(2)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-2",
                onClick: (e) => e.stopPropagation(),
                onKeyDown: (e) => e.stopPropagation(),
                children: [
                  isPending && (justConfirmed ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.span,
                    {
                      initial: { scale: 0 },
                      animate: { scale: 1 },
                      className: "flex items-center gap-1.5 text-xs text-emerald-400 font-semibold",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5" }),
                        "Confirmed!"
                      ]
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "hero",
                      size: "sm",
                      loading: isConfirming,
                      onClick: () => onConfirm(res.id),
                      "data-ocid": "reservation-confirm",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-3.5 w-3.5" }),
                        "Confirm Payment"
                      ]
                    }
                  )),
                  canCancel && !justConfirmed && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "danger",
                      size: "sm",
                      onClick: () => onCancel(res.id),
                      "data-ocid": "reservation-cancel",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" }),
                        "Cancel"
                      ]
                    }
                  )
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function HistoryRow({ res, index }) {
  const start = new Date(Number(res.startTime / 1000000n));
  const end = new Date(Number(res.endTime / 1000000n));
  const isCompleted = res.status === ReservationStatus.completed;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.tr,
    {
      initial: { opacity: 0, x: -10 },
      animate: { opacity: 1, x: 0 },
      transition: { delay: index * 0.05, duration: 0.3 },
      className: "border-b border-border/40 hover:bg-muted/20 transition-smooth",
      "data-ocid": "history-row",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-3 px-4 text-xs font-mono text-muted-foreground", children: [
          "#",
          res.id.toString().padStart(6, "0")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-3 px-4 text-sm text-foreground", children: [
          "Spot #",
          res.spotId.toString()
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-xs text-muted-foreground", children: start.toLocaleDateString(void 0, {
          month: "short",
          day: "numeric",
          year: "numeric"
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-3 px-4 text-xs text-muted-foreground", children: [
          start.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          " – ",
          end.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-3 px-4 text-sm font-semibold text-foreground tabular-nums text-right", children: [
          "$",
          res.totalPrice.toFixed(2)
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: isCompleted ? "completed" : "cancelled", children: isCompleted ? "Completed" : "Cancelled" }) })
      ]
    }
  );
}
function EmptySection({ message }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center py-10 text-center rounded-2xl border border-dashed border-border/60 bg-muted/10",
      "data-ocid": "section-empty",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Car, { className: "h-8 w-8 text-muted-foreground/30 mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: message }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/map", className: "mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "ghost", size: "sm", "data-ocid": "empty-find-parking", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5" }),
          "Find Parking"
        ] }) })
      ]
    }
  );
}
function DashboardPage() {
  const {
    isAuthenticated,
    isLoading: authLoading,
    login,
    principal,
    userRole
  } = useAuth();
  const navigate = useNavigate();
  const { data: reservations = [], isLoading } = useMyReservations();
  const { mutate: cancelReservation } = useCancelReservation();
  const { mutate: confirmReservation, isPending: confirming } = useConfirmReservation();
  const [qrRes, setQrRes] = reactExports.useState(null);
  const [confirmedId, setConfirmedId] = reactExports.useState(null);
  const [confirmingId, setConfirmingId] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate({ to: "/login" });
    }
  }, [isAuthenticated, authLoading, navigate]);
  const handleCancel = reactExports.useCallback(
    (id) => {
      cancelReservation(id, {
        onSuccess: () => ue.success("Reservation cancelled successfully."),
        onError: () => ue.error("Failed to cancel reservation. Please try again.")
      });
    },
    [cancelReservation]
  );
  const handleConfirm = reactExports.useCallback(
    (id) => {
      setConfirmingId(id);
      confirmReservation(
        { reservationId: id, paymentIntentId: `mock_pi_${Date.now()}` },
        {
          onSuccess: () => {
            setConfirmedId(id);
            setConfirmingId(null);
            ue.success("Payment confirmed! Your spot is reserved.");
          },
          onError: () => {
            setConfirmingId(null);
            ue.error("Payment confirmation failed. Please try again.");
          }
        }
      );
    },
    [confirmReservation]
  );
  if (authLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(PageLoader, {});
  }
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex items-center justify-center bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        className: "text-center space-y-5 p-8 rounded-2xl border border-border/60 bg-card max-w-sm w-full mx-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-8 w-8 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-bold font-display text-foreground", children: "Sign in Required" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Please sign in to view your parking reservations." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "hero",
              size: "lg",
              onClick: login,
              className: "w-full",
              "data-ocid": "dashboard-login",
              children: "Sign in with Internet Identity"
            }
          )
        ]
      }
    ) });
  }
  const shortPrincipal = principal ? `${principal.slice(0, 8)}…` : "—";
  const activeNow = reservations.filter(
    (r) => r.status === ReservationStatus.active
  );
  const upcoming = reservations.filter(
    (r) => r.status === ReservationStatus.pending || r.status === ReservationStatus.confirmed
  );
  const history = reservations.filter(
    (r) => r.status === ReservationStatus.completed || r.status === ReservationStatus.cancelled
  );
  const amountSaved = history.filter((r) => r.status === ReservationStatus.completed).reduce((sum, r) => sum + r.totalPrice * 0.12, 0);
  const stats = [
    {
      label: "Total Reservations",
      value: reservations.length,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Car, { className: "h-5 w-5" }),
      accent: "primary",
      index: 0
    },
    {
      label: "Active Now",
      value: activeNow.length,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-5 w-5" }),
      accent: "emerald",
      index: 1
    },
    {
      label: "Upcoming",
      value: upcoming.length,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-5 w-5" }),
      accent: "gold",
      index: 2
    },
    {
      label: "Amount Saved",
      value: `$${amountSaved.toFixed(2)}`,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-5 w-5" }),
      accent: "secondary",
      index: 3
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-10 pb-12", "data-ocid": "dashboard-page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: -12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5 },
          className: "relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/15 via-card to-secondary/10 p-6 md:p-8",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-4 w-4 text-accent" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-accent uppercase tracking-wider", children: "Welcome back" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl md:text-3xl font-bold font-display text-foreground", children: "Dashboard" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 font-mono", children: shortPrincipal })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: userRole === UserRole.admin ? "active" : userRole === UserRole.user ? "confirmed" : "default",
                    pulse: userRole === UserRole.admin,
                    children: userRole === UserRole.admin ? "Admin" : userRole === UserRole.user ? "User" : "Guest"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/map", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "hero",
                    size: "sm",
                    "data-ocid": "dashboard-find-parking",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5" }),
                      "Find Parking"
                    ]
                  }
                ) })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: stats.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { ...s }, s.label)) }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-full border-2 border-primary border-t-transparent animate-spin mx-auto" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Loading your reservations…" })
      ] }) }) : reservations.length === 0 ? (
        // ── Full empty state
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.95 },
            animate: { opacity: 1, scale: 1 },
            className: "flex flex-col items-center justify-center py-24 text-center",
            "data-ocid": "dashboard-empty",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Car, { className: "h-10 w-10 text-primary/60" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-1 -right-1 h-6 w-6 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent text-xs", children: "0" }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-bold font-display text-foreground", children: "No reservations yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-2 max-w-xs", children: "Find and reserve a parking spot near you. Secure, fast, and always available." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/map", className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "hero", size: "lg", "data-ocid": "dashboard-cta", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4" }),
                "Browse Parking Spots"
              ] }) })
            ]
          }
        )
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "section-active", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-lg bg-emerald-500/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-4 w-4 text-emerald-400" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-bold font-display text-foreground", children: "Active Now" }),
            activeNow.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "active", pulse: true, children: activeNow.length })
          ] }),
          activeNow.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptySection, { message: "No active reservations right now." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4", children: activeNow.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ReservationCard,
            {
              res: r,
              index: i,
              onCancel: handleCancel,
              onViewQr: setQrRes,
              onConfirm: handleConfirm,
              isConfirming: confirmingId === r.id && confirming,
              confirmedId
            },
            r.id.toString()
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "section-upcoming", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-lg bg-amber-500/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-4 w-4 text-amber-400" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-bold font-display text-foreground", children: "Upcoming" }),
            upcoming.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "pending", children: upcoming.length })
          ] }),
          upcoming.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptySection, { message: "No upcoming reservations. Book a spot in advance." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4", children: upcoming.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ReservationCard,
            {
              res: r,
              index: i,
              onCancel: handleCancel,
              onViewQr: setQrRes,
              onConfirm: handleConfirm,
              isConfirming: confirmingId === r.id && confirming,
              confirmedId
            },
            r.id.toString()
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "section-history", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-lg bg-secondary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "h-4 w-4 text-secondary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-bold font-display text-foreground", children: "History" }),
            history.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "completed", children: history.length })
          ] }),
          history.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptySection, { message: "Your completed and cancelled reservations will appear here." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl border border-border overflow-hidden bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", "data-ocid": "history-table", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/30", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "ID" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Spot" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Date" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Time" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Status" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: history.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              HistoryRow,
              {
                res: r,
                index: i
              },
              r.id.toString()
            )) }) })
          ] }) }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Modal,
      {
        open: !!qrRes,
        onClose: () => setQrRes(null),
        title: "Parking Pass",
        size: "sm",
        children: qrRes && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "qr-modal-content", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col items-center gap-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Show this code at the parking entrance" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(QrCodeDisplay, { reservationId: qrRes.id }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border/60 bg-muted/20 p-4 space-y-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Spot" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground", children: [
                "#",
                qrRes.spotId.toString()
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Check-in" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: new Date(
                Number(qrRes.startTime / 1000000n)
              ).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Check-out" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: new Date(
                Number(qrRes.endTime / 1000000n)
              ).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between border-t border-border/40 pt-2 mt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Status" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ReservationBadge, { status: qrRes.status })
            ] })
          ] })
        ] })
      }
    )
  ] });
}
export {
  DashboardPage as default
};
