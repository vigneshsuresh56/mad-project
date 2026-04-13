import { c as createLucideIcon, u as useAuth, d as useNavigate, r as reactExports, A as AvailabilityStatus, j as jsxRuntimeExports, L as Layout, S as Search, X, B as Button, e as Amenity, f as cn, g as LoadingSpinner, M as MapPin } from "./index-CZsWODdB.js";
import { M as Modal, C as Calendar, u as ue } from "./Modal-CiaM3tbu.js";
import { b as useSearchSpots, a as Star, A as Accessibility, S as SpotCard, N as Navigation } from "./useSpots-CGMGuv2g.js";
import { u as useCreateReservation, A as AnimatePresence } from "./useReservations-BMUZham5.js";
import { m as motion, C as Car } from "./proxy-DnL7D20n.js";
import { Z as Zap } from "./zap-oulNvzdi.js";
import { a as Clock, C as CircleCheck } from "./ParkBadge-D8VvZapN.js";
import { S as Shield } from "./shield-5WEsGkv4.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
  ["path", { d: "M17 20V4", key: "1ejh1v" }],
  ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
  ["path", { d: "M7 4v16", key: "1glfcx" }]
];
const ArrowUpDown = createLucideIcon("arrow-up-down", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
const AMENITY_OPTIONS = [
  { value: Amenity.evCharging, label: "EV Charging", icon: Zap },
  { value: Amenity.covered, label: "Covered", icon: Car },
  { value: Amenity.twentyFourHours, label: "24/7 Access", icon: Clock },
  { value: Amenity.security, label: "Security", icon: Shield },
  { value: Amenity.valetParking, label: "Valet", icon: Star },
  { value: Amenity.handicapped, label: "Accessible", icon: Accessibility }
];
const SORT_OPTIONS = [
  { value: "price", label: "Price: Low → High" },
  { value: "availability", label: "Availability" },
  { value: "distance", label: "Distance" }
];
const MAP_BOUNDS = {
  latMin: 40.63,
  latMax: 40.78,
  lngMin: -74.02,
  lngMax: -73.77
};
function latLngToPercent(lat, lng) {
  const x = (lng - MAP_BOUNDS.lngMin) / (MAP_BOUNDS.lngMax - MAP_BOUNDS.lngMin) * 100;
  const y = (1 - (lat - MAP_BOUNDS.latMin) / (MAP_BOUNDS.latMax - MAP_BOUNDS.latMin)) * 100;
  return { x: Math.max(2, Math.min(98, x)), y: Math.max(2, Math.min(98, y)) };
}
function markerColor(status) {
  if (status === AvailabilityStatus.available) return "#10b981";
  if (status === AvailabilityStatus.maintenance) return "#f59e0b";
  return "#ef4444";
}
function SpotMarker({
  spot,
  isHighlighted,
  onClick
}) {
  const { x, y } = latLngToPercent(spot.latitude, spot.longitude);
  const color = markerColor(spot.status);
  const isAvailable = spot.status === AvailabilityStatus.available;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick,
      "aria-label": `${spot.name} — ${spot.status}`,
      "data-ocid": "map-marker",
      style: {
        left: `${x}%`,
        top: `${y}%`,
        "--marker-color": color
      },
      className: cn(
        "absolute -translate-x-1/2 -translate-y-1/2 group z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full",
        "transition-transform duration-200",
        isHighlighted && "z-20 scale-125"
      ),
      children: [
        isAvailable && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "absolute inset-0 rounded-full opacity-40 animate-ping",
            style: { backgroundColor: color }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: cn(
              "relative flex items-center justify-center w-8 h-8 rounded-full border-2 border-white/80 shadow-lg",
              "transition-all duration-200 group-hover:scale-110",
              isHighlighted && "border-white shadow-xl"
            ),
            style: { backgroundColor: color },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5 text-white fill-white/80" })
          }
        ),
        isHighlighted && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: "absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-0.5 rounded-md text-xs font-bold text-white shadow-lg whitespace-nowrap",
            style: { backgroundColor: color },
            children: [
              "$",
              spot.pricePerHour,
              "/hr"
            ]
          }
        )
      ]
    }
  );
}
function MapPanel({
  spots,
  highlightedId,
  onMarkerClick,
  userLocation,
  onLocate
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative w-full h-full min-h-[340px] overflow-hidden rounded-2xl border border-border bg-card",
      "data-ocid": "map-panel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "svg",
          {
            className: "absolute inset-0 w-full h-full",
            viewBox: "0 0 800 600",
            preserveAspectRatio: "xMidYMid slice",
            "aria-hidden": "true",
            role: "img",
            "aria-label": "Parking map",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "800", height: "600", fill: "oklch(0.13 0 0)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "ellipse",
                {
                  cx: "720",
                  cy: "450",
                  rx: "180",
                  ry: "300",
                  fill: "oklch(0.18 0.04 220)",
                  opacity: "0.6"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "ellipse",
                {
                  cx: "40",
                  cy: "560",
                  rx: "120",
                  ry: "140",
                  fill: "oklch(0.18 0.04 220)",
                  opacity: "0.4"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "rect",
                {
                  x: "280",
                  y: "140",
                  width: "90",
                  height: "70",
                  rx: "8",
                  fill: "oklch(0.22 0.05 142)",
                  opacity: "0.5"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "rect",
                {
                  x: "120",
                  y: "320",
                  width: "60",
                  height: "50",
                  rx: "6",
                  fill: "oklch(0.22 0.05 142)",
                  opacity: "0.4"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "line",
                {
                  x1: "0",
                  y1: "300",
                  x2: "800",
                  y2: "300",
                  stroke: "oklch(0.28 0 0)",
                  strokeWidth: "12"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "line",
                {
                  x1: "0",
                  y1: "200",
                  x2: "800",
                  y2: "200",
                  stroke: "oklch(0.28 0 0)",
                  strokeWidth: "8"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "line",
                {
                  x1: "0",
                  y1: "420",
                  x2: "800",
                  y2: "420",
                  stroke: "oklch(0.28 0 0)",
                  strokeWidth: "8"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "line",
                {
                  x1: "200",
                  y1: "0",
                  x2: "200",
                  y2: "600",
                  stroke: "oklch(0.28 0 0)",
                  strokeWidth: "12"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "line",
                {
                  x1: "400",
                  y1: "0",
                  x2: "400",
                  y2: "600",
                  stroke: "oklch(0.28 0 0)",
                  strokeWidth: "8"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "line",
                {
                  x1: "600",
                  y1: "0",
                  x2: "600",
                  y2: "600",
                  stroke: "oklch(0.28 0 0)",
                  strokeWidth: "8"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "line",
                {
                  x1: "0",
                  y1: "600",
                  x2: "400",
                  y2: "0",
                  stroke: "oklch(0.25 0 0)",
                  strokeWidth: "6"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "line",
                {
                  x1: "400",
                  y1: "600",
                  x2: "800",
                  y2: "100",
                  stroke: "oklch(0.25 0 0)",
                  strokeWidth: "5"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "line",
                {
                  x1: "0",
                  y1: "100",
                  x2: "800",
                  y2: "100",
                  stroke: "oklch(0.22 0 0)",
                  strokeWidth: "4"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "line",
                {
                  x1: "0",
                  y1: "500",
                  x2: "800",
                  y2: "500",
                  stroke: "oklch(0.22 0 0)",
                  strokeWidth: "4"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "line",
                {
                  x1: "100",
                  y1: "0",
                  x2: "100",
                  y2: "600",
                  stroke: "oklch(0.22 0 0)",
                  strokeWidth: "4"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "line",
                {
                  x1: "300",
                  y1: "0",
                  x2: "300",
                  y2: "600",
                  stroke: "oklch(0.22 0 0)",
                  strokeWidth: "3"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "line",
                {
                  x1: "500",
                  y1: "0",
                  x2: "500",
                  y2: "600",
                  stroke: "oklch(0.22 0 0)",
                  strokeWidth: "3"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "line",
                {
                  x1: "700",
                  y1: "0",
                  x2: "700",
                  y2: "600",
                  stroke: "oklch(0.22 0 0)",
                  strokeWidth: "3"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "line",
                {
                  x1: "0",
                  y1: "300",
                  x2: "800",
                  y2: "300",
                  stroke: "oklch(0.35 0.05 87)",
                  strokeWidth: "1",
                  strokeDasharray: "20,15"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "line",
                {
                  x1: "200",
                  y1: "0",
                  x2: "200",
                  y2: "600",
                  stroke: "oklch(0.35 0.05 87)",
                  strokeWidth: "1",
                  strokeDasharray: "20,15"
                }
              ),
              [60, 160, 260, 360, 460, 560, 660, 760].map(
                (x) => [60, 160, 260, 360, 460, 560].map((y) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "rect",
                  {
                    x: x - 30,
                    y: y - 25,
                    width: "60",
                    height: "50",
                    rx: "4",
                    fill: "oklch(0.17 0 0)",
                    opacity: "0.8"
                  },
                  `${x}-${y}`
                ))
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "800", height: "600", fill: "url(#grid)", opacity: "0.08" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "pattern",
                {
                  id: "grid",
                  width: "40",
                  height: "40",
                  patternUnits: "userSpaceOnUse",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "path",
                    {
                      d: "M 40 0 L 0 0 0 40",
                      fill: "none",
                      stroke: "oklch(0.5 0 0)",
                      strokeWidth: "0.5"
                    }
                  )
                }
              ) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30 pointer-events-none" }),
        spots.map((spot) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          SpotMarker,
          {
            spot,
            isHighlighted: highlightedId === spot.id,
            onClick: () => onMarkerClick(spot)
          },
          spot.id.toString()
        )),
        userLocation && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "absolute -translate-x-1/2 -translate-y-1/2 z-30",
            style: { left: `${userLocation.x}%`, top: `${userLocation.y}%` },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-0 rounded-full bg-blue-500 opacity-30 animate-ping" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative flex items-center justify-center w-5 h-5 rounded-full bg-blue-500 border-2 border-white shadow-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-white" }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 right-3 flex flex-col gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: onLocate,
            "aria-label": "Find my location",
            "data-ocid": "map-locate",
            className: "w-9 h-9 flex items-center justify-center rounded-xl bg-card/90 backdrop-blur border border-border shadow-md text-muted-foreground hover:text-primary transition-smooth hover:border-primary/40",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "h-4 w-4" })
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-3 left-3 flex items-center gap-3 px-3 py-2 bg-black/60 backdrop-blur-md rounded-xl border border-white/10", children: [
          { color: "#10b981", label: "Available" },
          { color: "#ef4444", label: "Occupied" },
          { color: "#f59e0b", label: "Maintenance" }
        ].map(({ color, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "w-2.5 h-2.5 rounded-full",
              style: { backgroundColor: color }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-white/80", children: label })
        ] }, label)) })
      ]
    }
  );
}
function AvailabilityCalendar({ pricePerHour }) {
  const today = /* @__PURE__ */ new Date();
  const days = [0, 1, 2].map((offset) => {
    const d = new Date(today);
    d.setDate(today.getDate() + offset);
    return d;
  });
  const slots = ["08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00"];
  const [selectedSlot, setSelectedSlot] = reactExports.useState(null);
  const isAvailable = (dayIdx, slot) => {
    const hash = (dayIdx * 7 + slot.charCodeAt(0) + slot.charCodeAt(3)) % 3;
    return hash !== 0;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: days.map((day, dayIdx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: dayIdx === 0 ? "Today" : day.toLocaleDateString("en", { weekday: "short" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: day.getDate() })
      ] }),
      slots.slice(0, 4).map((slot) => {
        const avail = isAvailable(dayIdx, slot);
        const isSelected = (selectedSlot == null ? void 0 : selectedSlot.day) === dayIdx && selectedSlot.slot === slot;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            disabled: !avail,
            onClick: () => avail && setSelectedSlot({ day: dayIdx, slot }),
            className: cn(
              "w-full py-1 text-xs rounded-md border transition-smooth",
              avail ? isSelected ? "bg-primary border-primary text-primary-foreground font-semibold" : "bg-muted/40 border-border text-foreground hover:border-primary/40 hover:bg-primary/10 cursor-pointer" : "bg-destructive/10 border-destructive/20 text-destructive/60 cursor-not-allowed"
            ),
            children: slot
          },
          slot
        );
      })
    ] }, day.toDateString())) }),
    selectedSlot && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-primary font-medium text-center", children: [
      "Selected:",
      " ",
      days[selectedSlot.day].toLocaleDateString("en", {
        weekday: "short",
        month: "short",
        day: "numeric"
      }),
      " ",
      "at ",
      selectedSlot.slot,
      " · $",
      pricePerHour,
      "/hr"
    ] })
  ] });
}
function MapPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = reactExports.useState("");
  const [maxPrice, setMaxPrice] = reactExports.useState();
  const [selectedAmenities, setSelectedAmenities] = reactExports.useState([]);
  const [availabilityOnly, setAvailabilityOnly] = reactExports.useState(false);
  const [showFilters, setShowFilters] = reactExports.useState(false);
  const [sortKey, setSortKey] = reactExports.useState("availability");
  const [highlightedSpotId, setHighlightedSpotId] = reactExports.useState(
    null
  );
  const [userLocation, setUserLocation] = reactExports.useState(null);
  const [detailSpot, setDetailSpot] = reactExports.useState(null);
  const [reserveStep, setReserveStep] = reactExports.useState(
    "detail"
  );
  const [hours, setHours] = reactExports.useState(2);
  const [startDate, setStartDate] = reactExports.useState(() => {
    const d = /* @__PURE__ */ new Date();
    d.setMinutes(0, 0, 0);
    d.setHours(d.getHours() + 1);
    return d.toISOString().slice(0, 16);
  });
  const listPanelRef = reactExports.useRef(null);
  const { data: spots = [], isLoading } = useSearchSpots({
    amenities: selectedAmenities,
    maxPrice
  });
  const { mutate: createReservation, isPending } = useCreateReservation();
  const filtered = reactExports.useMemo(() => {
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
        (a, b) => Number(b.availableSpots) - Number(a.availableSpots)
      );
    return result;
  }, [spots, query, availabilityOnly, sortKey]);
  const activeFilterCount = selectedAmenities.length + (maxPrice ? 1 : 0) + (availabilityOnly ? 1 : 0);
  const toggleAmenity = (a) => setSelectedAmenities(
    (prev) => prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]
  );
  const clearFilters = () => {
    setQuery("");
    setSelectedAmenities([]);
    setMaxPrice(void 0);
    setAvailabilityOnly(false);
  };
  const handleMarkerClick = reactExports.useCallback((spot) => {
    setHighlightedSpotId(spot.id);
    setTimeout(() => {
      var _a;
      const card = (_a = listPanelRef.current) == null ? void 0 : _a.querySelector(
        `[data-spot-id="${spot.id}"]`
      );
      card == null ? void 0 : card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 50);
  }, []);
  const handleOpenDetail = (spot) => {
    setDetailSpot(spot);
    setReserveStep("detail");
    setHours(2);
  };
  const handleLocate = () => {
    var _a;
    (_a = navigator.geolocation) == null ? void 0 : _a.getCurrentPosition(
      (pos) => {
        const { x, y } = latLngToPercent(
          pos.coords.latitude,
          pos.coords.longitude
        );
        setUserLocation({ x, y });
        ue.success("Location found!");
      },
      () => ue.error("Could not access location")
    );
  };
  const handleReserve = () => {
    if (!isAuthenticated) {
      ue.info("Sign in to reserve a parking spot");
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
        durationHours: BigInt(hours)
      },
      {
        onSuccess: () => {
          ue.success("Booking confirmed — go to Dashboard to view details", {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 text-emerald-500" }),
            duration: 5e3
          });
          setDetailSpot(null);
          navigate({ to: "/dashboard" });
        },
        onError: () => ue.error("Failed to create reservation. Please try again.")
      }
    );
  };
  const totalCost = detailSpot ? (detailSpot.pricePerHour * hours).toFixed(2) : "0";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 mb-4", "data-ocid": "map-page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "search",
              placeholder: "Search by name, city or area…",
              value: query,
              onChange: (e) => setQuery(e.target.value),
              className: "w-full h-11 pl-10 pr-10 bg-card border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
              "data-ocid": "search-input"
            }
          ),
          query && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setQuery(""),
              className: "absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground",
              "aria-label": "Clear search",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative shrink-0 hidden sm:block", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpDown, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              value: sortKey,
              onChange: (e) => setSortKey(e.target.value),
              className: "h-11 pl-9 pr-8 bg-card border border-border rounded-xl text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring appearance-none cursor-pointer",
              "data-ocid": "sort-select",
              children: SORT_OPTIONS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o.value, children: o.label }, o.value))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: activeFilterCount > 0 ? "primary" : "ghost",
            size: "sm",
            onClick: () => setShowFilters((v) => !v),
            className: "shrink-0 h-11",
            "data-ocid": "filter-toggle",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "h-4 w-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Filters" }),
              activeFilterCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center justify-center w-5 h-5 rounded-full bg-white/20 text-xs font-bold", children: activeFilterCount })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between text-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: filtered.length }),
        " ",
        "spots found",
        activeFilterCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: clearFilters,
            className: "ml-3 text-xs text-primary hover:underline",
            "data-ocid": "clear-filters",
            children: "Clear all filters"
          }
        )
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showFilters && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, height: 0 },
        animate: { opacity: 1, height: "auto" },
        exit: { opacity: 0, height: 0 },
        transition: { duration: 0.2, ease: "easeInOut" },
        className: "overflow-hidden mb-4",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "p-4 bg-card border border-border rounded-2xl space-y-5",
            "data-ocid": "filter-panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3", children: "Amenities" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: AMENITY_OPTIONS.map(({ value, label, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => toggleAmenity(value),
                    "data-ocid": "amenity-filter",
                    className: cn(
                      "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-smooth",
                      selectedAmenities.includes(value) ? "bg-primary/15 border-primary/40 text-primary" : "bg-background border-border text-muted-foreground hover:text-foreground hover:border-border/80"
                    ),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-3 w-3" }),
                      label
                    ]
                  },
                  value
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "max-price",
                      className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap",
                      children: "Max $/hr"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        id: "max-price",
                        type: "number",
                        min: 1,
                        max: 100,
                        placeholder: "Any",
                        value: maxPrice ?? "",
                        onChange: (e) => setMaxPrice(
                          e.target.value ? Number(e.target.value) : void 0
                        ),
                        className: "w-24 h-9 pl-6 pr-3 bg-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                        "data-ocid": "price-filter"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-muted-foreground", children: "$" })
                  ] }),
                  maxPrice && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setMaxPrice(void 0),
                      className: "text-xs text-muted-foreground hover:text-foreground",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      id: "availability-toggle",
                      role: "switch",
                      "aria-checked": availabilityOnly,
                      onClick: () => setAvailabilityOnly((v) => !v),
                      onKeyDown: (e) => e.key === "Enter" && setAvailabilityOnly((v) => !v),
                      "data-ocid": "availability-toggle",
                      className: cn(
                        "relative w-9 h-5 rounded-full transition-smooth cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        availabilityOnly ? "bg-primary border-primary" : "bg-muted border-border"
                      ),
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: cn(
                            "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all duration-200",
                            availabilityOnly ? "left-4" : "left-0.5"
                          )
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "availability-toggle",
                      className: "text-xs font-medium text-muted-foreground cursor-pointer",
                      children: "Available only"
                    }
                  )
                ] })
              ] })
            ]
          }
        )
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col lg:flex-row gap-4 h-[calc(100vh-280px)] min-h-[500px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:w-[60%] h-64 lg:h-full shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        MapPanel,
        {
          spots: filtered,
          highlightedId: highlightedSpotId,
          onMarkerClick: (spot) => {
            handleMarkerClick(spot);
            handleOpenDetail(spot);
          },
          userLocation,
          onLocate: handleLocate
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:w-[40%] flex flex-col min-h-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sm:hidden mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpDown, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              value: sortKey,
              onChange: (e) => setSortKey(e.target.value),
              className: "w-full h-10 pl-9 pr-8 bg-card border border-border rounded-xl text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring appearance-none",
              "data-ocid": "sort-select-mobile",
              children: SORT_OPTIONS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o.value, children: o.label }, o.value))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            ref: listPanelRef,
            className: "flex-1 overflow-y-auto space-y-3 pr-1 scrollbar-thin",
            "data-ocid": "spots-list",
            children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { className: "py-20", text: "Finding parking spots…" }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 12 },
                animate: { opacity: 1, y: 0 },
                className: "flex flex-col items-center justify-center py-20 text-center",
                "data-ocid": "spots-empty",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-muted/40 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-8 w-8 text-muted-foreground/50" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground mb-1", children: "No spots found" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-4", children: "Try adjusting your search or filters" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "sm", onClick: clearFilters, children: "Clear all filters" })
                ]
              }
            ) : filtered.map((spot, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, x: 16 },
                animate: { opacity: 1, x: 0 },
                transition: { delay: index * 0.04 },
                "data-spot-id": spot.id.toString(),
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    onClick: () => setHighlightedSpotId(spot.id),
                    onKeyDown: (e) => e.key === "Enter" && setHighlightedSpotId(spot.id),
                    role: "presentation",
                    className: cn(
                      "transition-smooth",
                      highlightedSpotId === spot.id && "ring-2 ring-primary/60 rounded-2xl shadow-lg shadow-primary/10"
                    ),
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SpotCard,
                      {
                        spot,
                        onReserve: handleOpenDetail,
                        onViewDetails: handleOpenDetail
                      }
                    )
                  }
                )
              },
              spot.id.toString()
            ))
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Modal,
      {
        open: !!detailSpot,
        onClose: () => setDetailSpot(null),
        title: reserveStep === "detail" ? (detailSpot == null ? void 0 : detailSpot.name) ?? "" : "Confirm Booking",
        size: "md",
        children: [
          detailSpot && reserveStep === "detail" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "spot-detail-modal", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-sm text-muted-foreground mt-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  detailSpot.latitude.toFixed(4),
                  ",",
                  " ",
                  detailSpot.longitude.toFixed(4)
                ] })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-bold font-display text-foreground", children: [
                  "$",
                  detailSpot.pricePerHour,
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-normal text-muted-foreground", children: "/hr" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  detailSpot.availableSpots.toString(),
                  " of",
                  " ",
                  detailSpot.totalSpots.toString(),
                  " open"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: cn(
                  "flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium border",
                  detailSpot.status === AvailabilityStatus.available ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-500" : detailSpot.status === AvailabilityStatus.maintenance ? "bg-amber-500/10 border-amber-500/30 text-amber-500" : "bg-destructive/10 border-destructive/30 text-destructive"
                ),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: cn(
                        "w-2 h-2 rounded-full",
                        detailSpot.status === AvailabilityStatus.available && "bg-emerald-500 animate-pulse",
                        detailSpot.status === AvailabilityStatus.maintenance && "bg-amber-500",
                        detailSpot.status === AvailabilityStatus.occupied && "bg-destructive"
                      )
                    }
                  ),
                  detailSpot.status === AvailabilityStatus.available ? "Available now" : detailSpot.status === AvailabilityStatus.maintenance ? "Under maintenance" : "Fully occupied"
                ]
              }
            ),
            detailSpot.amenities.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2", children: "Amenities" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: detailSpot.amenities.map((amenity) => {
                const opt = AMENITY_OPTIONS.find(
                  (o) => o.value === amenity
                );
                if (!opt) return null;
                const Icon = opt.icon;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: "flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 border border-primary/20 rounded-lg text-xs font-medium text-primary",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-3 w-3" }),
                      opt.label
                    ]
                  },
                  amenity
                );
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3", children: "Availability Calendar" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AvailabilityCalendar, { pricePerHour: detailSpot.pricePerHour })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-1", children: isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "hero",
                size: "md",
                onClick: handleReserve,
                disabled: detailSpot.status !== AvailabilityStatus.available,
                className: "w-full",
                "data-ocid": "detail-reserve-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-4 w-4" }),
                  "Reserve This Spot"
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "hero",
                  size: "md",
                  onClick: () => {
                    login();
                  },
                  className: "w-full",
                  "data-ocid": "detail-login-btn",
                  children: "Log in to Reserve"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-center text-muted-foreground", children: "Sign in with Internet Identity to book" })
            ] }) })
          ] }),
          detailSpot && reserveStep === "booking" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "booking-modal", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-3 bg-muted/30 rounded-xl border border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: detailSpot.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  "$",
                  detailSpot.pricePerHour,
                  "/hr"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs px-2 py-1 bg-emerald-500/15 text-emerald-500 rounded-md font-medium border border-emerald-500/25", children: "Available" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "start-time",
                  className: "text-sm font-medium text-foreground block mb-1.5",
                  children: "Start time"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "start-time",
                  type: "datetime-local",
                  value: startDate,
                  onChange: (e) => setStartDate(e.target.value),
                  min: (/* @__PURE__ */ new Date()).toISOString().slice(0, 16),
                  className: "w-full h-10 px-3 bg-card border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                  "data-ocid": "start-time-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "duration",
                  className: "text-sm font-medium text-foreground block mb-1.5",
                  children: "Duration"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "select",
                  {
                    id: "duration",
                    value: hours,
                    onChange: (e) => setHours(Number(e.target.value)),
                    className: "w-full h-10 pl-3 pr-8 bg-card border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring appearance-none",
                    "data-ocid": "duration-select",
                    children: [1, 2, 3, 4, 6, 8, 12, 24].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: h, children: [
                      h,
                      " ",
                      h === 1 ? "hour" : "hours"
                    ] }, h))
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 bg-primary/10 border border-primary/25 rounded-xl space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                  hours,
                  "h × $",
                  detailSpot.pricePerHour,
                  "/hr"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
                  "$",
                  totalCost
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-primary/20 pt-2 flex justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: "Total" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-lg font-bold font-display text-primary", children: [
                  "$",
                  totalCost
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "md",
                  onClick: () => setReserveStep("detail"),
                  className: "flex-1",
                  "data-ocid": "booking-back",
                  children: "Back"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "hero",
                  size: "md",
                  loading: isPending,
                  onClick: handleConfirmReserve,
                  className: "flex-1",
                  "data-ocid": "booking-confirm",
                  children: "Confirm Booking"
                }
              )
            ] })
          ] })
        ]
      }
    )
  ] });
}
export {
  MapPage as default
};
