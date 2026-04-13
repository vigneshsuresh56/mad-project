import { c as createLucideIcon, j as jsxRuntimeExports, f as cn, M as MapPin, B as Button, e as Amenity, h as useActorInstance, i as useQuery, A as AvailabilityStatus } from "./index-CZsWODdB.js";
import { A as AvailabilityBadge, a as Clock } from "./ParkBadge-D8VvZapN.js";
import { Z as Zap } from "./zap-oulNvzdi.js";
import { S as Shield } from "./shield-5WEsGkv4.js";
import { C as Car } from "./proxy-DnL7D20n.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "16", cy: "4", r: "1", key: "1grugj" }],
  ["path", { d: "m18 19 1-7-6 1", key: "r0i19z" }],
  ["path", { d: "m5 8 3-3 5.5 3-2.36 3.5", key: "9ptxx2" }],
  ["path", { d: "M4.24 14.5a5 5 0 0 0 6.88 6", key: "10kmtu" }],
  ["path", { d: "M13.76 17.5a5 5 0 0 0-6.88-6", key: "2qq6rc" }]
];
const Accessibility = createLucideIcon("accessibility", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["polygon", { points: "3 11 22 2 13 21 11 13 3 11", key: "1ltx0t" }]
];
const Navigation = createLucideIcon("navigation", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode);
const amenityIcons = {
  [Amenity.covered]: { icon: Car, label: "Covered" },
  [Amenity.security]: { icon: Shield, label: "Security" },
  [Amenity.evCharging]: { icon: Zap, label: "EV Charging" },
  [Amenity.valetParking]: { icon: Star, label: "Valet" },
  [Amenity.twentyFourHours]: { icon: Clock, label: "24/7" },
  [Amenity.handicapped]: { icon: Accessibility, label: "Accessible" }
};
function PriceDisplay({
  price,
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("flex items-baseline gap-0.5", className), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "$" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl font-bold font-display text-foreground", children: price.toFixed(0) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "/hr" })
  ] });
}
function SpotCard({
  spot,
  onReserve,
  onViewDetails,
  className,
  compact = false
}) {
  const isAvailable = spot.status === "available" && spot.isActive;
  const availPct = spot.totalSpots > 0n ? Number(spot.availableSpots * 100n / spot.totalSpots) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "article",
    {
      className: cn(
        "group relative bg-card border border-border rounded-2xl overflow-hidden transition-smooth",
        "hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10",
        !isAvailable && "opacity-75",
        className
      ),
      "data-ocid": "spot-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-smooth",
              isAvailable && "opacity-100"
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("p-5", compact && "p-4"), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold font-display text-foreground truncate text-sm leading-tight", children: spot.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-1 text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs truncate", children: [
                  spot.latitude.toFixed(4),
                  ", ",
                  spot.longitude.toFixed(4)
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AvailabilityBadge, { status: spot.status })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(PriceDisplay, { price: spot.pricePerHour }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground", children: [
                spot.availableSpots.toString(),
                "/",
                spot.totalSpots.toString()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "spots open" })
            ] })
          ] }),
          !compact && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: cn(
                "h-full rounded-full transition-smooth",
                availPct > 50 ? "bg-emerald-500" : availPct > 20 ? "bg-amber-500" : "bg-red-500"
              ),
              style: { width: `${availPct}%` }
            }
          ) }) }),
          spot.amenities.length > 0 && !compact && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5 mb-4", children: spot.amenities.slice(0, 4).map((amenity) => {
            const { icon: Icon, label } = amenityIcons[amenity];
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                title: label,
                className: "flex items-center gap-1 px-2 py-0.5 bg-muted/60 rounded-md text-xs text-muted-foreground",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-3 w-3" }),
                  label
                ]
              },
              amenity
            );
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            onViewDetails && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "sm",
                onClick: () => onViewDetails(spot),
                className: "flex-1 text-xs",
                "data-ocid": "spot-view-details",
                children: "Details"
              }
            ),
            onReserve && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: isAvailable ? "primary" : "secondary",
                size: "sm",
                onClick: () => onReserve(spot),
                disabled: !isAvailable,
                className: "flex-1 text-xs",
                "data-ocid": "spot-reserve",
                children: isAvailable ? "Reserve" : "Unavailable"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
const MOCK_SPOTS = [
  {
    id: 1n,
    name: "Downtown Central Garage",
    latitude: 40.7128,
    longitude: -74.006,
    pricePerHour: 8,
    status: AvailabilityStatus.available,
    amenities: [Amenity.covered, Amenity.security, Amenity.evCharging],
    availableSpots: 12n,
    totalSpots: 50n,
    isActive: true,
    photoUrls: [],
    ownerId: {
      _isPrincipal: true,
      toText: () => "",
      toString: () => ""
    },
    createdAt: BigInt(Date.now()),
    updatedAt: BigInt(Date.now())
  },
  {
    id: 2n,
    name: "Midtown Express Parking",
    latitude: 40.754,
    longitude: -73.984,
    pricePerHour: 12,
    status: AvailabilityStatus.available,
    amenities: [Amenity.twentyFourHours, Amenity.handicapped],
    availableSpots: 5n,
    totalSpots: 30n,
    isActive: true,
    photoUrls: [],
    ownerId: {
      _isPrincipal: true,
      toText: () => "",
      toString: () => ""
    },
    createdAt: BigInt(Date.now()),
    updatedAt: BigInt(Date.now())
  },
  {
    id: 3n,
    name: "Westside Valet Premium",
    latitude: 40.765,
    longitude: -73.992,
    pricePerHour: 25,
    status: AvailabilityStatus.available,
    amenities: [Amenity.valetParking, Amenity.covered, Amenity.security],
    availableSpots: 8n,
    totalSpots: 20n,
    isActive: true,
    photoUrls: [],
    ownerId: {
      _isPrincipal: true,
      toText: () => "",
      toString: () => ""
    },
    createdAt: BigInt(Date.now()),
    updatedAt: BigInt(Date.now())
  },
  {
    id: 4n,
    name: "Harbor View Open Lot",
    latitude: 40.7023,
    longitude: -74.013,
    pricePerHour: 5,
    status: AvailabilityStatus.occupied,
    amenities: [],
    availableSpots: 0n,
    totalSpots: 40n,
    isActive: true,
    photoUrls: [],
    ownerId: {
      _isPrincipal: true,
      toText: () => "",
      toString: () => ""
    },
    createdAt: BigInt(Date.now()),
    updatedAt: BigInt(Date.now())
  },
  {
    id: 5n,
    name: "Airport Long-Term EV Hub",
    latitude: 40.64,
    longitude: -73.779,
    pricePerHour: 15,
    status: AvailabilityStatus.available,
    amenities: [Amenity.evCharging, Amenity.twentyFourHours, Amenity.covered],
    availableSpots: 20n,
    totalSpots: 60n,
    isActive: true,
    photoUrls: [],
    ownerId: {
      _isPrincipal: true,
      toText: () => "",
      toString: () => ""
    },
    createdAt: BigInt(Date.now()),
    updatedAt: BigInt(Date.now())
  },
  {
    id: 6n,
    name: "Arts District Secure Lot",
    latitude: 40.73,
    longitude: -74,
    pricePerHour: 7,
    status: AvailabilityStatus.maintenance,
    amenities: [Amenity.security, Amenity.handicapped],
    availableSpots: 0n,
    totalSpots: 25n,
    isActive: false,
    photoUrls: [],
    ownerId: {
      _isPrincipal: true,
      toText: () => "",
      toString: () => ""
    },
    createdAt: BigInt(Date.now()),
    updatedAt: BigInt(Date.now())
  }
];
function useSearchSpots(req) {
  const { actor, isFetching } = useActorInstance();
  return useQuery({
    queryKey: ["spots", "search", req],
    queryFn: async () => {
      if (!actor) return MOCK_SPOTS;
      try {
        return await actor.searchSpots(req);
      } catch {
        return MOCK_SPOTS;
      }
    },
    enabled: !isFetching,
    staleTime: 30 * 1e3
  });
}
function useListSpots() {
  const { actor, isFetching } = useActorInstance();
  return useQuery({
    queryKey: ["spots", "list"],
    queryFn: async () => {
      if (!actor) return MOCK_SPOTS;
      try {
        return await actor.searchSpots({ amenities: [] });
      } catch {
        return MOCK_SPOTS;
      }
    },
    enabled: !isFetching,
    staleTime: 30 * 1e3
  });
}
export {
  Accessibility as A,
  Navigation as N,
  SpotCard as S,
  Star as a,
  useSearchSpots as b,
  useListSpots as u
};
