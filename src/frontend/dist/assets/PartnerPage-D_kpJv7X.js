import { c as createLucideIcon, h as useActorInstance, i as useQuery, k as useQueryClient, u as useAuth, d as useNavigate, r as reactExports, j as jsxRuntimeExports, P as PageLoader, b as Building2, B as Button, L as Layout, f as cn, e as Amenity, M as MapPin } from "./index-CZsWODdB.js";
import { a as useMutation, M as Modal, u as ue, C as Calendar } from "./Modal-CiaM3tbu.js";
import { C as CircleCheck, a as Clock, B as Badge, R as ReservationBadge } from "./ParkBadge-D8VvZapN.js";
import { S as Sparkles, T as TrendingUp } from "./trending-up-HyZffpMO.js";
import { U as Users, C as ChevronRight } from "./users-DnV760Bu.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$7 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode$7);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [
  ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
  ["path", { d: "M18 17V9", key: "2bz60n" }],
  ["path", { d: "M13 17V5", key: "1frdt8" }],
  ["path", { d: "M8 17v-3", key: "17ska0" }]
];
const ChartColumn = createLucideIcon("chart-column", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["line", { x1: "12", x2: "12", y1: "2", y2: "22", key: "7eqyqh" }],
  ["path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", key: "1b0p4s" }]
];
const DollarSign = createLucideIcon("dollar-sign", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M12 20h9", key: "t2du7b" }],
  [
    "path",
    {
      d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",
      key: "1ykcvy"
    }
  ]
];
const PenLine = createLucideIcon("pen-line", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["line", { x1: "19", x2: "5", y1: "5", y2: "19", key: "1x9vlm" }],
  ["circle", { cx: "6.5", cy: "6.5", r: "2.5", key: "4mh3h7" }],
  ["circle", { cx: "17.5", cy: "17.5", r: "2.5", key: "1mdrzq" }]
];
const Percent = createLucideIcon("percent", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 2v10", key: "mnfbl" }],
  ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04", key: "obofu9" }]
];
const Power = createLucideIcon("power", __iconNode);
function useMySpots() {
  const { actor, isFetching } = useActorInstance();
  return useQuery({
    queryKey: ["partner", "spots"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMySpots();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30 * 1e3
  });
}
function usePartnerBookings(spotId) {
  const { actor, isFetching } = useActorInstance();
  return useQuery({
    queryKey: ["partner", "bookings", spotId == null ? void 0 : spotId.toString()],
    queryFn: async () => {
      if (!actor || spotId === null) return [];
      return actor.getPartnerBookings(spotId);
    },
    enabled: !!actor && !isFetching && spotId !== null
  });
}
function useCreateSpot() {
  const { actor } = useActorInstance();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Not connected");
      return actor.createSpot(req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["partner", "spots"] });
      queryClient.invalidateQueries({ queryKey: ["spots"] });
    }
  });
}
function useUpdateSpot() {
  const { actor } = useActorInstance();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateSpot(req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["partner", "spots"] });
      queryClient.invalidateQueries({ queryKey: ["spots"] });
    }
  });
}
function useToggleSpotActive() {
  const { actor } = useActorInstance();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (spotId) => {
      if (!actor) throw new Error("Not connected");
      return actor.toggleSpotActive(spotId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["partner", "spots"] });
      queryClient.invalidateQueries({ queryKey: ["spots"] });
    }
  });
}
const AMENITY_OPTIONS = [
  { value: Amenity.covered, label: "Covered", emoji: "🏠" },
  { value: Amenity.security, label: "Security", emoji: "🔒" },
  { value: Amenity.evCharging, label: "EV Charging", emoji: "⚡" },
  { value: Amenity.valetParking, label: "Valet", emoji: "🎩" },
  { value: Amenity.twentyFourHours, label: "24/7 Access", emoji: "🕐" },
  { value: Amenity.handicapped, label: "Accessible", emoji: "♿" }
];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
function mockOccupancy(spotCount) {
  const base = Math.min(spotCount * 12, 85);
  return DAYS.map((day, i) => ({
    day,
    pct: Math.max(
      10,
      Math.min(
        98,
        base + Math.round(Math.sin((i + 1) * 0.9) * 20 + (i % 2 === 0 ? 8 : -5))
      )
    )
  }));
}
const defaultForm = {
  name: "",
  address: "",
  latitude: "",
  longitude: "",
  pricePerHour: "",
  totalSpots: "",
  amenities: []
};
function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  color = "primary"
}) {
  const colorMap = {
    primary: "text-primary bg-primary/10 border-primary/20",
    emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    amber: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    secondary: "text-secondary bg-secondary/10 border-secondary/20"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-5 flex items-start gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("rounded-xl p-2.5 border", colorMap[color]), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display text-foreground", children: value }),
      sub && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: sub })
    ] })
  ] });
}
function OccupancyChart({ spots }) {
  const data = reactExports.useMemo(() => mockOccupancy(spots.length), [spots.length]);
  const maxPct = Math.max(...data.map((d) => d.pct));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-4 w-4 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground", children: "Occupancy Trend" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Last 7 days" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end gap-2 h-24", children: data.map(({ day, pct }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col items-center gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-mono", children: [
        pct,
        "%"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "w-full rounded-t-md overflow-hidden bg-muted/40",
          style: { height: "64px" },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: cn(
                "w-full rounded-t-md transition-smooth",
                pct === maxPct ? "bg-gradient-to-t from-primary to-secondary" : pct > 70 ? "bg-emerald-500/70" : pct > 40 ? "bg-primary/50" : "bg-muted"
              ),
              style: {
                height: `${pct / 100 * 64}px`,
                marginTop: `${64 - pct / 100 * 64}px`
              }
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: day })
    ] }, day)) })
  ] });
}
function LotCard({
  spot,
  onEdit,
  onToggle,
  toggling
}) {
  const availPct = spot.totalSpots > 0n ? Number(spot.availableSpots * 100n / spot.totalSpots) : 0;
  const isActive = spot.isActive;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "bg-card border border-border rounded-2xl overflow-hidden transition-smooth group",
        "hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10",
        !isActive && "opacity-60"
      ),
      "data-ocid": "partner-lot-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "h-1 w-full",
              isActive ? "bg-gradient-to-r from-primary via-secondary to-emerald-500" : "bg-muted"
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold font-display text-foreground truncate", children: spot.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-1 text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs truncate", children: [
                  spot.latitude.toFixed(4),
                  ", ",
                  spot.longitude.toFixed(4)
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: isActive ? "available" : "occupied", pulse: isActive, children: isActive ? "Active" : "Inactive" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-lg px-2.5 py-2 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Spots" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold font-display text-foreground", children: spot.totalSpots.toString() })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-lg px-2.5 py-2 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Open" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold font-display text-emerald-400", children: spot.availableSpots.toString() })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-lg px-2.5 py-2 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "$/hr" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold font-display text-primary", children: [
                "$",
                spot.pricePerHour
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Availability" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-medium text-foreground", children: [
                availPct,
                "%"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: cn(
                  "h-full rounded-full transition-smooth",
                  availPct > 50 ? "bg-emerald-500" : availPct > 20 ? "bg-amber-500" : "bg-red-500"
                ),
                style: { width: `${availPct}%` }
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "ghost",
                size: "sm",
                onClick: () => onEdit(spot),
                className: "flex-1 text-xs",
                "data-ocid": "partner-edit-lot",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "h-3.5 w-3.5" }),
                  "Edit"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: isActive ? "danger" : "secondary",
                size: "sm",
                onClick: () => onToggle(spot),
                loading: toggling,
                className: "flex-1 text-xs",
                "data-ocid": "partner-toggle-lot",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Power, { className: "h-3.5 w-3.5" }),
                  isActive ? "Deactivate" : "Activate"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
const STEPS = ["Location", "Pricing", "Amenities", "Confirm"];
function StepIndicator({ current }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0 mb-6", children: STEPS.map((label, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center flex-1 last:flex-none", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: cn(
            "h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold transition-smooth border-2",
            idx < current ? "bg-primary border-primary text-primary-foreground" : idx === current ? "bg-primary/20 border-primary text-primary" : "bg-muted/40 border-border text-muted-foreground"
          ),
          children: idx < current ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4" }) : idx + 1
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: cn(
            "text-xs mt-1 font-medium",
            idx === current ? "text-foreground" : "text-muted-foreground"
          ),
          children: label
        }
      )
    ] }),
    idx < STEPS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: cn(
          "flex-1 h-0.5 mx-1 mb-5 transition-smooth",
          idx < current ? "bg-primary" : "bg-border"
        )
      }
    )
  ] }, label)) });
}
function inputClass(error) {
  return cn(
    "w-full h-10 px-3 bg-background border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
    error ? "border-destructive focus:ring-destructive/30" : "border-border"
  );
}
function FieldLabel({
  htmlFor,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "label",
    {
      htmlFor,
      className: "block text-sm font-medium text-foreground mb-1.5",
      children
    }
  );
}
function BookingsSection({ spotId }) {
  const { data: bookings = [], isLoading } = usePartnerBookings(spotId);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: ["sk1", "sk2", "sk3"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 bg-muted/30 rounded-lg animate-pulse" }, k)) });
  }
  if (bookings.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-8 text-muted-foreground",
        "data-ocid": "bookings-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-8 w-8 mx-auto mb-2 opacity-40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "No bookings yet for this lot" })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", "data-ocid": "bookings-table", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border", children: [
      "Reservation ID",
      "Spot ID",
      "User",
      "Date",
      "Duration",
      "Total",
      "Status"
    ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "th",
      {
        className: "text-left text-xs text-muted-foreground font-medium py-2 px-3 first:pl-0",
        children: h
      },
      h
    )) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: bookings.map((b) => {
      const startDate = new Date(Number(b.startTime) / 1e6);
      const durationMs = Number(b.endTime - b.startTime) / 1e6;
      const durationHrs = Math.round(durationMs / 36e5);
      const principal = b.userId.toString();
      const shortPrincipal = principal.length > 12 ? `${principal.slice(0, 6)}…${principal.slice(-4)}` : principal;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          className: "border-b border-border/50 hover:bg-muted/20 transition-smooth",
          "data-ocid": "booking-row",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-3 px-3 pl-0 font-mono text-xs text-muted-foreground", children: [
              "#",
              b.id.toString()
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-3 px-3 font-mono text-xs text-muted-foreground", children: [
              "#",
              b.spotId.toString()
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3 font-mono text-xs text-foreground", children: shortPrincipal }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3 text-xs text-foreground", children: startDate.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "2-digit"
            }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-3 px-3 text-xs text-foreground text-right", children: [
              durationHrs,
              "h"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-3 px-3 text-xs font-semibold text-foreground text-right", children: [
              "$",
              b.totalPrice.toFixed(2)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReservationBadge, { status: b.status }) })
          ]
        },
        b.id.toString()
      );
    }) })
  ] }) });
}
function PartnerPage() {
  const { isAuthenticated, isLoading: authLoading, login } = useAuth();
  const navigate = useNavigate();
  const { data: spots = [], isLoading } = useMySpots();
  const { mutate: createSpot, isPending: creating } = useCreateSpot();
  const { mutate: updateSpot, isPending: updating } = useUpdateSpot();
  const { mutate: toggleActive, isPending: toggling } = useToggleSpotActive();
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [modalMode, setModalMode] = reactExports.useState("create");
  const [editingSpot, setEditingSpot] = reactExports.useState(null);
  const [step, setStep] = reactExports.useState(0);
  const [form, setForm] = reactExports.useState(defaultForm);
  const [selectedSpotId, setSelectedSpotId] = reactExports.useState(null);
  const [errors, setErrors] = reactExports.useState({});
  reactExports.useEffect(() => {
    if (!authLoading && !isAuthenticated) navigate({ to: "/login" });
  }, [isAuthenticated, authLoading, navigate]);
  const totalLots = spots.length;
  const totalSpots = spots.reduce((acc, s) => acc + Number(s.totalSpots), 0);
  const avgOccupancy = totalSpots > 0 ? Math.round(
    spots.reduce(
      (acc, s) => acc + (Number(s.totalSpots) - Number(s.availableSpots)),
      0
    ) / totalSpots * 100
  ) : 0;
  const monthRevenue = spots.reduce(
    (acc, s) => acc + s.pricePerHour * (Number(s.totalSpots) - Number(s.availableSpots)) * 8,
    0
  );
  reactExports.useEffect(() => {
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
  const openEdit = (spot) => {
    setModalMode("edit");
    setEditingSpot(spot);
    setForm({
      name: spot.name,
      address: `${spot.latitude.toFixed(4)}, ${spot.longitude.toFixed(4)}`,
      latitude: String(spot.latitude),
      longitude: String(spot.longitude),
      pricePerHour: String(spot.pricePerHour),
      totalSpots: String(Number(spot.totalSpots)),
      amenities: [...spot.amenities]
    });
    setStep(0);
    setErrors({});
    setModalOpen(true);
  };
  const handleField = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: void 0 }));
  };
  const toggleAmenity = (a) => setForm((f) => ({
    ...f,
    amenities: f.amenities.includes(a) ? f.amenities.filter((x) => x !== a) : [...f.amenities, a]
  }));
  const validateStep = () => {
    const newErrors = {};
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
      const req = {
        name: form.name.trim(),
        latitude: Number(form.latitude),
        longitude: Number(form.longitude),
        pricePerHour: Number(form.pricePerHour),
        totalSpots: BigInt(Number(form.totalSpots)),
        amenities: form.amenities,
        photoUrls: []
      };
      createSpot(req, {
        onSuccess: () => {
          ue.success("Parking lot created successfully!");
          setModalOpen(false);
          setForm(defaultForm);
          setStep(0);
        },
        onError: () => ue.error("Failed to create lot. Please try again.")
      });
    } else if (editingSpot) {
      const req = {
        id: editingSpot.id,
        name: form.name.trim(),
        latitude: Number(form.latitude),
        longitude: Number(form.longitude),
        pricePerHour: Number(form.pricePerHour),
        totalSpots: BigInt(Number(form.totalSpots)),
        amenities: form.amenities,
        photoUrls: editingSpot.photoUrls
      };
      updateSpot(req, {
        onSuccess: () => {
          ue.success("Lot updated successfully!");
          setModalOpen(false);
          setEditingSpot(null);
        },
        onError: () => ue.error("Failed to update lot. Please try again.")
      });
    }
  };
  const handleToggle = (spot) => {
    toggleActive(spot.id, {
      onSuccess: () => ue.success(
        `Lot ${spot.isActive ? "deactivated" : "activated"} successfully.`
      ),
      onError: () => ue.error("Failed to update lot status.")
    });
  };
  if (authLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(PageLoader, {});
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex items-center justify-center bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-5 max-w-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-8 w-8 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-display text-foreground", children: "Partner Access Required" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-2", children: "Sign in with your partner credentials to access the dashboard." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "hero",
          size: "lg",
          onClick: login,
          "data-ocid": "partner-login",
          children: [
            "Sign In to Dashboard",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
          ]
        }
      )
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8 pb-12", "data-ocid": "partner-page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-4 w-4 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-primary uppercase tracking-wider", children: "Partner Dashboard" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold font-display text-foreground", children: "My Parking Lots" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Manage your locations, monitor bookings, and grow your revenue." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "hero",
            size: "md",
            onClick: openCreate,
            "data-ocid": "add-lot-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
              "Add New Lot"
            ]
          }
        )
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: ["s1", "s2", "s3", "s4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "h-28 bg-card border border-border rounded-2xl animate-pulse"
        },
        k
      )) }) : spots.length === 0 ? (
        /* ── Empty state ──────────────────────────────────────────────── */
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-24 text-center",
            "data-ocid": "partner-empty",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-24 w-24 rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-12 w-12 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-2 -right-2 h-8 w-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-4 w-4 text-white" }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold font-display text-foreground mb-3", children: "Welcome to Your Partner Dashboard" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-md mb-2", children: "You haven't listed any parking lots yet. Add your first lot to start earning revenue and helping drivers find parking in your area." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "text-sm text-muted-foreground mb-8 space-y-1", children: [
                "Set your own pricing",
                "Manage availability in real-time",
                "Track bookings and revenue"
              ].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2 justify-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5 text-emerald-400" }),
                t
              ] }, t)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "hero",
                  size: "lg",
                  onClick: openCreate,
                  "data-ocid": "partner-add-first",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
                    "Add Your First Lot"
                  ]
                }
              )
            ]
          }
        )
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "grid grid-cols-2 lg:grid-cols-4 gap-4",
            "data-ocid": "partner-stats",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  icon: Building2,
                  label: "Total Lots",
                  value: String(totalLots),
                  sub: "active locations",
                  color: "primary"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  icon: Users,
                  label: "Total Spots",
                  value: String(totalSpots),
                  sub: "across all lots",
                  color: "secondary"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  icon: Percent,
                  label: "Avg Occupancy",
                  value: `${avgOccupancy}%`,
                  sub: "current utilization",
                  color: "emerald"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  icon: DollarSign,
                  label: "Est. Monthly Rev.",
                  value: `$${monthRevenue.toLocaleString("en-US", { maximumFractionDigits: 0 })}`,
                  sub: "based on current data",
                  color: "amber"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(OccupancyChart, { spots }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-4 w-4 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-sm font-semibold text-foreground", children: [
                "My Lots (",
                totalLots,
                ")"
              ] })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "grid sm:grid-cols-2 gap-4",
                "data-ocid": "partner-lots-grid",
                children: spots.map((spot) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  LotCard,
                  {
                    spot,
                    onEdit: openEdit,
                    onToggle: handleToggle,
                    toggling
                  },
                  spot.id.toString()
                ))
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-2xl p-6",
            "data-ocid": "partner-bookings",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground", children: "Recent Bookings" })
                ] }),
                spots.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Filter by lot:" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 flex-wrap", children: spots.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setSelectedSpotId(s.id),
                      className: cn(
                        "px-2.5 py-1 rounded-lg text-xs font-medium border transition-smooth",
                        selectedSpotId === s.id ? "bg-primary/20 border-primary/40 text-primary" : "bg-background border-border text-muted-foreground hover:text-foreground"
                      ),
                      "data-ocid": "bookings-lot-filter",
                      children: s.name.length > 16 ? `${s.name.slice(0, 16)}…` : s.name
                    },
                    s.id.toString()
                  )) })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookingsSection, { spotId: selectedSpotId })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Modal,
      {
        open: modalOpen,
        onClose: () => {
          setModalOpen(false);
          setStep(0);
        },
        title: modalMode === "create" ? "Add New Parking Lot" : "Edit Parking Lot",
        size: "md",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "lot-modal", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(StepIndicator, { current: step }),
          step === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FieldLabel, { htmlFor: "lot-name", children: "Lot Name *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "lot-name",
                  type: "text",
                  placeholder: "e.g. Downtown Central Garage",
                  value: form.name,
                  onChange: (e) => handleField("name", e.target.value),
                  className: inputClass(!!errors.name),
                  "data-ocid": "lot-name-input"
                }
              ),
              errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-1", children: errors.name })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FieldLabel, { htmlFor: "lot-address", children: "Address / Description" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "lot-address",
                  type: "text",
                  placeholder: "123 Main St, New York, NY",
                  value: form.address,
                  onChange: (e) => handleField("address", e.target.value),
                  className: inputClass(),
                  "data-ocid": "lot-address-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldLabel, { htmlFor: "lot-lat", children: "Latitude *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "lot-lat",
                    type: "number",
                    step: "any",
                    placeholder: "40.7128",
                    value: form.latitude,
                    onChange: (e) => handleField("latitude", e.target.value),
                    className: inputClass(!!errors.latitude),
                    "data-ocid": "lot-lat-input"
                  }
                ),
                errors.latitude && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-1", children: errors.latitude })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldLabel, { htmlFor: "lot-lng", children: "Longitude *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "lot-lng",
                    type: "number",
                    step: "any",
                    placeholder: "-74.0060",
                    value: form.longitude,
                    onChange: (e) => handleField("longitude", e.target.value),
                    className: inputClass(!!errors.longitude),
                    "data-ocid": "lot-lng-input"
                  }
                ),
                errors.longitude && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-1", children: errors.longitude })
              ] })
            ] })
          ] }),
          step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldLabel, { htmlFor: "lot-price", children: "Price per Hour ($) *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "lot-price",
                    type: "number",
                    min: 0.5,
                    step: 0.5,
                    placeholder: "8.00",
                    value: form.pricePerHour,
                    onChange: (e) => handleField("pricePerHour", e.target.value),
                    className: inputClass(!!errors.pricePerHour),
                    "data-ocid": "lot-price-input"
                  }
                ),
                errors.pricePerHour && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-1", children: errors.pricePerHour })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldLabel, { htmlFor: "lot-total", children: "Total Spots *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "lot-total",
                    type: "number",
                    min: 1,
                    step: 1,
                    placeholder: "50",
                    value: form.totalSpots,
                    onChange: (e) => handleField("totalSpots", e.target.value),
                    className: inputClass(!!errors.totalSpots),
                    "data-ocid": "lot-total-input"
                  }
                ),
                errors.totalSpots && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-1", children: errors.totalSpots })
              ] })
            ] }),
            form.pricePerHour && form.totalSpots && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary/10 border border-primary/20 rounded-xl p-4 flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-5 w-5 text-primary shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Est. daily revenue at full capacity" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xl font-bold font-display text-primary", children: [
                  "$",
                  (Number(form.pricePerHour) * Number(form.totalSpots) * 8).toLocaleString("en-US", { maximumFractionDigits: 0 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-normal text-muted-foreground ml-1", children: "/ day" })
                ] })
              ] })
            ] })
          ] }),
          step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-4", children: "Select the amenities available at this parking lot." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", children: AMENITY_OPTIONS.map(({ value, label, emoji }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => toggleAmenity(value),
                className: cn(
                  "flex items-center gap-2.5 px-3 py-3 rounded-xl text-sm font-medium border transition-smooth text-left",
                  form.amenities.includes(value) ? "bg-primary/15 border-primary/40 text-primary" : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-border/80"
                ),
                "data-ocid": "lot-amenity-toggle",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", children: emoji }),
                  label,
                  form.amenities.includes(value) && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5 ml-auto shrink-0 text-primary" })
                ]
              },
              value
            )) })
          ] }),
          step === 3 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 border border-border rounded-xl p-4 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h4", { className: "text-sm font-semibold text-foreground flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-4 w-4 text-primary" }),
              form.name
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-x-6 gap-y-2 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Location" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-foreground font-medium", children: [
                  Number(form.latitude).toFixed(4),
                  ",",
                  " ",
                  Number(form.longitude).toFixed(4)
                ] })
              ] }),
              form.address && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Address" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium", children: form.address })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Price / hr" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-primary font-bold", children: [
                  "$",
                  form.pricePerHour
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Total Spots" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-bold", children: form.totalSpots })
              ] })
            ] }),
            form.amenities.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Amenities" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5 mt-1", children: form.amenities.map((a) => {
                const opt = AMENITY_OPTIONS.find((o) => o.value === a);
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: "px-2 py-0.5 bg-primary/10 border border-primary/20 rounded-md text-xs text-primary font-medium",
                    children: [
                      opt == null ? void 0 : opt.emoji,
                      " ",
                      opt == null ? void 0 : opt.label
                    ]
                  },
                  a
                );
              }) })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-6", children: [
            step > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "ghost",
                size: "md",
                onClick: handleBack,
                className: "gap-1",
                "data-ocid": "modal-back",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" }),
                  "Back"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1" }),
            step < STEPS.length - 1 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "hero",
                size: "md",
                onClick: handleNext,
                className: "gap-1",
                "data-ocid": "modal-next",
                children: [
                  "Next",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "hero",
                size: "md",
                loading: creating || updating,
                onClick: handleSubmit,
                "data-ocid": "modal-submit",
                children: modalMode === "create" ? "Create Lot" : "Save Changes"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  PartnerPage as default
};
