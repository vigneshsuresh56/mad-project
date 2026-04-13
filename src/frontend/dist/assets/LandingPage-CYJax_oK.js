import { r as reactExports, j as jsxRuntimeExports, L as Layout, a as Link, B as Button, M as MapPin, b as Building2 } from "./index-CZsWODdB.js";
import { u as useListSpots, N as Navigation, S as SpotCard, a as Star } from "./useSpots-CGMGuv2g.js";
import { r as resolveElements, m as motion, C as Car } from "./proxy-DnL7D20n.js";
import { C as ChevronRight, U as Users } from "./users-DnV760Bu.js";
import { Q as QrCode } from "./qr-code-B9J71WF0.js";
import { C as CircleCheck } from "./ParkBadge-D8VvZapN.js";
import "./zap-oulNvzdi.js";
import "./shield-5WEsGkv4.js";
const thresholds = {
  some: 0,
  all: 1
};
function inView(elementOrSelector, onStart, { root, margin: rootMargin, amount = "some" } = {}) {
  const elements = resolveElements(elementOrSelector);
  const activeIntersections = /* @__PURE__ */ new WeakMap();
  const onIntersectionChange = (entries) => {
    entries.forEach((entry) => {
      const onEnd = activeIntersections.get(entry.target);
      if (entry.isIntersecting === Boolean(onEnd))
        return;
      if (entry.isIntersecting) {
        const newOnEnd = onStart(entry.target, entry);
        if (typeof newOnEnd === "function") {
          activeIntersections.set(entry.target, newOnEnd);
        } else {
          observer.unobserve(entry.target);
        }
      } else if (typeof onEnd === "function") {
        onEnd(entry);
        activeIntersections.delete(entry.target);
      }
    });
  };
  const observer = new IntersectionObserver(onIntersectionChange, {
    root,
    rootMargin,
    threshold: typeof amount === "number" ? amount : thresholds[amount]
  });
  elements.forEach((element) => observer.observe(element));
  return () => observer.disconnect();
}
function useInView(ref, { root, margin, amount, once = false, initial = false } = {}) {
  const [isInView, setInView] = reactExports.useState(initial);
  reactExports.useEffect(() => {
    if (!ref.current || once && isInView)
      return;
    const onEnter = () => {
      setInView(true);
      return once ? void 0 : () => setInView(false);
    };
    const options = {
      root: root && root.current || void 0,
      margin,
      amount
    };
    return inView(ref.current, onEnter, options);
  }, [root, ref, margin, once, amount]);
  return isInView;
}
const heroStats = [
  { value: "50,000+", label: "Parking Spots" },
  { value: "120+", label: "Cities" },
  { value: "2M+", label: "Reservations" }
];
const features = [
  {
    icon: Navigation,
    title: "Real-Time Availability",
    desc: "Live green/red indicators across 50k+ spots. Know what's open before you leave the driveway.",
    accent: "primary",
    delay: 0
  },
  {
    icon: MapPin,
    title: "Smart Map Search",
    desc: "GPS-powered search finds the nearest open spot. Filter by price, amenities, and distance.",
    accent: "secondary",
    delay: 0.1
  },
  {
    icon: QrCode,
    title: "Instant Booking",
    desc: "Reserve in one tap and receive a QR confirmation. Your spot waits — guaranteed.",
    accent: "accent",
    delay: 0.2
  }
];
const steps = [
  {
    num: "01",
    icon: MapPin,
    title: "Search",
    desc: "Enter your destination or tap GPS. See all available spots on an interactive map in real time."
  },
  {
    num: "02",
    icon: Car,
    title: "Reserve",
    desc: "Pick your spot, pick your time. Confirm in one tap — no registration fees, no surprises."
  },
  {
    num: "03",
    icon: QrCode,
    title: "Park",
    desc: "Navigate straight to your reserved bay. Scan your QR at the gate and walk to your destination."
  }
];
const testimonials = [
  {
    initials: "RM",
    name: "Rachel Morrison",
    role: "Daily Commuter",
    review: "I used to spend 20 minutes hunting for parking every morning. ParkSmart cut that to zero — I walk straight to my reserved spot.",
    stars: 5
  },
  {
    initials: "DJ",
    name: "Daniel Jimenez",
    role: "Rideshare Driver",
    review: "As someone who parks 6+ hours daily, the cost savings with Premium paid for itself in week one. The map is insanely accurate.",
    stars: 5
  },
  {
    initials: "SK",
    name: "Sophia Kim",
    role: "Event Planner",
    review: "I book parking for client events across the city. The partner integration is seamless and the support team is incredibly responsive.",
    stars: 5
  },
  {
    initials: "TW",
    name: "Thomas Webb",
    role: "Business Traveler",
    review: "When I land at an unfamiliar airport, ParkSmart is the first app I open. 120+ cities and it works flawlessly everywhere.",
    stars: 5
  }
];
const pricing = [
  {
    tier: "Free",
    price: "$0",
    period: "forever",
    desc: "Browse spots, explore the map, and plan your routes.",
    badge: null,
    cta: "Get Started",
    ctaVariant: "secondary",
    ctaTo: "/map",
    features: [
      "Browse 50,000+ spots",
      "Real-time availability map",
      "Save favorite locations",
      "Mobile-optimized experience"
    ],
    excluded: ["Advance reservations", "Priority spots", "Partner discounts"]
  },
  {
    tier: "Premium",
    price: "$9.99",
    period: "per month",
    desc: "Unlimited bookings, priority access, and exclusive discounts.",
    badge: "Most Popular",
    cta: "Start Free Trial",
    ctaVariant: "hero",
    ctaTo: "/map",
    features: [
      "Everything in Free",
      "Unlimited reservations",
      "QR confirmation codes",
      "Priority spot access",
      "Partner discount network",
      "24/7 concierge support"
    ],
    excluded: []
  },
  {
    tier: "Partner",
    price: "Custom",
    period: "revenue share",
    desc: "List your parking lots and earn from every booking.",
    badge: null,
    cta: "Become a Partner",
    ctaVariant: "secondary",
    ctaTo: "/partner",
    features: [
      "List unlimited lots",
      "Real-time occupancy dashboard",
      "Automated payouts",
      "API & hardware integration",
      "Revenue analytics",
      "Dedicated account manager"
    ],
    excluded: []
  }
];
const footerLinks = {
  Product: [
    { label: "Find Parking", to: "/map" },
    { label: "My Bookings", to: "/dashboard" },
    { label: "Pricing", to: "/" },
    { label: "Mobile App", to: "/" }
  ],
  Company: [
    { label: "About Us", to: "/" },
    { label: "Careers", to: "/" },
    { label: "Blog", to: "/" },
    { label: "Partner With Us", to: "/partner" }
  ],
  Legal: [
    { label: "Privacy Policy", to: "/" },
    { label: "Terms of Service", to: "/" },
    { label: "Cookie Policy", to: "/" }
  ]
};
function AnimatedStat({ value, label }) {
  const ref = reactExports.useRef(null);
  const isInView = useInView(ref, { once: true });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref, className: "flex flex-col items-center text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.p,
      {
        initial: { opacity: 0, scale: 0.8 },
        animate: isInView ? { opacity: 1, scale: 1 } : {},
        transition: { duration: 0.5, type: "spring" },
        className: "text-4xl sm:text-5xl font-extrabold font-display bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent shine-text",
        style: {
          backgroundImage: "linear-gradient(90deg, oklch(0.62 0.21 142), oklch(0.7 0.19 174), oklch(0.75 0.28 87), oklch(0.62 0.21 142))"
        },
        children: value
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 font-medium", children: label })
  ] });
}
function FloatingPin({
  className,
  color = "primary",
  label
}) {
  const colorMap = {
    primary: "bg-primary/20 border-primary/40 text-primary shadow-primary/30",
    secondary: "bg-secondary/20 border-secondary/40 text-secondary shadow-secondary/30",
    accent: "bg-accent/20 border-accent/40 text-accent shadow-accent/30"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `absolute hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full border backdrop-blur-sm shadow-lg text-xs font-semibold pointer-events-none ${colorMap[color]} ${className}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3" }),
        label && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-current pulse-subtle" })
      ]
    }
  );
}
const STAR_POSITIONS = [1, 2, 3, 4, 5];
function Stars({ count }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5", children: STAR_POSITIONS.slice(0, count).map((pos) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-4 w-4 fill-accent text-accent" }, pos)) });
}
function LandingPage() {
  const { data: spots = [] } = useListSpots();
  const featuredSpots = spots.filter((s) => s.status === "available").slice(0, 3);
  const [heroLoaded, setHeroLoaded] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { fullWidth: true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative min-h-screen flex items-center overflow-hidden bg-background", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 mesh-gradient" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: "/assets/generated/hero-parking-premium.dim_1400x900.jpg",
            alt: "",
            "aria-hidden": "true",
            onLoad: () => setHeroLoaded(true),
            className: `w-full h-full object-cover transition-opacity duration-1000 ${heroLoaded ? "opacity-30" : "opacity-0"}`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/20" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/4 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-primary/8 blur-[120px] pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-secondary/8 blur-[100px] pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        FloatingPin,
        {
          className: "top-[20%] right-[15%] float-pin",
          color: "primary",
          label: "12 spots open"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        FloatingPin,
        {
          className: "top-[35%] right-[28%] float-pin-delay-1",
          color: "secondary",
          label: "$8/hr"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        FloatingPin,
        {
          className: "top-[60%] right-[10%] float-pin-delay-2",
          color: "accent",
          label: "EV Charging"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        FloatingPin,
        {
          className: "top-[15%] right-[42%] float-pin-delay-3",
          color: "primary",
          label: "Reserved"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        FloatingPin,
        {
          className: "top-[72%] right-[35%] float-pin-delay-4",
          color: "secondary",
          label: "5 spots open"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 pt-40", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 40 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary font-semibold mb-8 backdrop-blur-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-primary pulse-subtle" }),
              "50,000+ spots available right now"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold font-display leading-[1.02] tracking-tight mb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Park Smarter." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "shine-text bg-clip-text text-transparent",
                  style: {
                    backgroundImage: "linear-gradient(90deg, oklch(0.62 0.21 142), oklch(0.7 0.19 174), oklch(0.75 0.28 87), oklch(0.62 0.21 142))",
                    backgroundSize: "200% auto"
                  },
                  children: "Arrive Faster."
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl sm:text-2xl text-muted-foreground leading-relaxed max-w-2xl mb-10", children: "ParkSmart connects drivers to verified parking spots in real time. Reserve your spot before you leave — and walk straight in." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-4 items-start", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/map", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "hero", size: "lg", "data-ocid": "hero-cta-find", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-5 w-5" }),
                "Find Parking Now",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/partner", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "secondary",
                  size: "lg",
                  "data-ocid": "hero-cta-partner",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-5 w-5" }),
                    "List Your Lot"
                  ]
                }
              ) })
            ] })
          ]
        }
      ) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 right-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.5, duration: 0.6 },
          className: "flex flex-col sm:flex-row items-center justify-start gap-8 sm:gap-16 py-8 border-t border-border/30",
          children: heroStats.map(({ value, label }) => /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedStat, { value, label }, label))
        }
      ) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/20 border-y border-border/30 py-28", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.6 },
          className: "text-center mb-20",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-primary tracking-widest uppercase mb-3", children: "Why ParkSmart" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-4xl sm:text-5xl font-bold font-display text-foreground mb-5", children: [
              "Smarter parking,",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent", children: "every time" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg text-muted-foreground max-w-2xl mx-auto", children: "We've rebuilt urban parking from the ground up — one seamless, stress-free experience at a time." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8", children: features.map(({ icon: Icon, title, desc, accent, delay }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 36 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
          className: "group relative p-8 bg-card border border-border rounded-3xl hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/8 transition-smooth overflow-hidden",
          "data-ocid": "feature-card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `absolute -top-12 -right-12 h-32 w-32 rounded-full bg-${accent}/10 blur-3xl opacity-0 group-hover:opacity-100 transition-smooth`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `h-14 w-14 rounded-2xl bg-${accent}/15 border border-${accent}/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-smooth`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `h-7 w-7 text-${accent}` })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold font-display text-foreground mb-3", children: title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed", children: desc }),
            accent === "primary" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-primary pulse-subtle" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-primary font-medium", children: "Live data" })
            ] })
          ]
        },
        title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-28", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "text-center mb-20",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-secondary tracking-widest uppercase mb-3", children: "How It Works" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-4xl sm:text-5xl font-bold font-display text-foreground mb-5", children: [
              "Park in",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent", children: "3 steps" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg text-muted-foreground", children: "From search to parked in under a minute." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:block absolute top-12 left-1/6 right-1/6 h-px bg-gradient-to-r from-primary/30 via-secondary/30 to-accent/30" }),
        steps.map(({ num, icon: Icon, title, desc }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 30 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { delay: i * 0.18, duration: 0.6 },
            className: "flex flex-col items-center text-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mb-8 z-10", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-24 w-24 rounded-full bg-gradient-to-br from-primary via-secondary to-accent p-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full w-full rounded-full bg-background flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-9 w-9 text-primary" }) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -bottom-2 -right-2 h-7 w-7 rounded-full bg-card border-2 border-primary text-primary text-xs font-black font-display flex items-center justify-center", children: i + 1 })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-2xl font-bold font-display text-foreground mb-3", children: title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed max-w-xs", children: desc })
            ]
          },
          num
        ))
      ] })
    ] }) }),
    featuredSpots.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/20 border-y border-border/30 py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "flex items-end justify-between mb-12",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-primary tracking-widest uppercase mb-2", children: "Available Now" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl sm:text-4xl font-bold font-display text-foreground", children: "Top spots near you" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/map", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "ghost",
                size: "md",
                "data-ocid": "hero-see-all",
                className: "hidden sm:flex",
                children: [
                  "See all spots",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
                ]
              }
            ) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: featuredSpots.map((spot, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.12 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/map", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SpotCard, { spot }) })
        },
        spot.id.toString()
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-28", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "text-center mb-16",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-accent tracking-widest uppercase mb-3", children: "Trusted by Drivers" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-4xl sm:text-5xl font-bold font-display text-foreground mb-4", children: [
              "What our community",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent", children: "says" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Stars, { count: 5 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm font-medium", children: "4.9 · 12,000+ reviews" })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6", children: testimonials.map(({ initials, name, role, review, stars }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.1, duration: 0.6 },
          className: "p-6 bg-card border border-border rounded-2xl hover:border-primary/25 hover:shadow-xl hover:shadow-primary/5 transition-smooth",
          "data-ocid": "testimonial-card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Stars, { count: stars }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground leading-relaxed mt-4 mb-5", children: [
              '"',
              review,
              '"'
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-9 w-9 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-xs font-bold text-primary-foreground shrink-0", children: initials }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: role })
              ] })
            ] })
          ]
        },
        name
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/20 border-y border-border/30 py-28", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "text-center mb-16",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-primary tracking-widest uppercase mb-3", children: "Simple Pricing" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-4xl sm:text-5xl font-bold font-display text-foreground mb-5", children: [
              "Plans for every",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent", children: "driver" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg text-muted-foreground", children: "Start free. Upgrade when you need more." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8 items-start", children: pricing.map(
        ({
          tier,
          price,
          period,
          desc,
          badge,
          cta,
          ctaVariant,
          ctaTo,
          features: planFeatures,
          excluded
        }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 36 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { delay: i * 0.12, duration: 0.6 },
            className: `relative p-8 rounded-3xl border transition-smooth ${badge ? "bg-gradient-to-b from-primary/10 to-card border-primary/30 shadow-2xl shadow-primary/15 scale-[1.03]" : "bg-card border-border hover:border-primary/20"}`,
            "data-ocid": "pricing-card",
            children: [
              badge && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-4 left-1/2 -translate-x-1/2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-4 py-1.5 bg-primary text-primary-foreground text-xs font-bold rounded-full shadow-lg shadow-primary/30", children: badge }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-bold font-display text-foreground mb-1", children: tier }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-1.5 mb-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl font-extrabold font-display text-foreground", children: price }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: period })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: desc })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: ctaTo, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: ctaVariant,
                  size: "md",
                  className: "w-full justify-center mb-8",
                  "data-ocid": `pricing-cta-${tier.toLowerCase()}`,
                  children: cta
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-3", children: [
                planFeatures.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2.5 text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 text-primary shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: f })
                ] }, f)),
                excluded.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "li",
                  {
                    className: "flex items-center gap-2.5 text-sm opacity-40",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-4 rounded-full border border-border shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground line-through", children: f })
                    ]
                  },
                  f
                ))
              ] })
            ]
          },
          tier
        )
      ) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative bg-background py-28 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[700px] rounded-full bg-primary/8 blur-[100px]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/3 left-1/3 h-[300px] w-[400px] rounded-full bg-secondary/8 blur-[80px]" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative max-w-4xl mx-auto px-4 sm:px-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.7 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary font-semibold mb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-4 w-4" }),
              "200,000+ drivers already parked smarter"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-5xl sm:text-6xl lg:text-7xl font-extrabold font-display text-foreground mb-6 leading-tight", children: [
              "Your next spot",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "shine-text bg-clip-text text-transparent",
                  style: {
                    backgroundImage: "linear-gradient(90deg, oklch(0.62 0.21 142), oklch(0.7 0.19 174), oklch(0.75 0.28 87), oklch(0.62 0.21 142))",
                    backgroundSize: "200% auto"
                  },
                  children: "is waiting."
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl text-muted-foreground mb-12 max-w-2xl mx-auto", children: "Stop circling blocks. Start arriving confident. Reserve your spot in seconds — completely free to start." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/map", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "hero", size: "lg", "data-ocid": "cta-banner-btn", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-5 w-5" }),
                "Find a Spot Now",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/partner", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "secondary",
                  size: "lg",
                  "data-ocid": "cta-banner-partner",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-5 w-5" }),
                    "List Your Lot"
                  ]
                }
              ) })
            ] })
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "bg-card border-t border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-9 w-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-md shadow-primary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4.5 w-4.5 text-white" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-xl font-display text-foreground", children: [
              "Park",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Smart" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed max-w-xs", children: "The smarter way to find, reserve, and navigate to parking — across 120+ cities worldwide." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 w-2 rounded-full bg-primary pulse-subtle" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-primary font-medium", children: "Live in 120+ cities" })
          ] })
        ] }),
        Object.entries(footerLinks).map(([col, links]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-xs font-semibold text-foreground tracking-widest uppercase mb-5", children: col }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", children: links.map(({ label, to }) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to,
              className: "text-sm text-muted-foreground hover:text-foreground transition-smooth",
              children: label
            }
          ) }, label)) })
        ] }, col))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-border/50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          "© ",
          (/* @__PURE__ */ new Date()).getFullYear(),
          " ParkSmart. All rights reserved."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "hover:text-foreground transition-smooth",
            children: "Built with love using caffeine.ai"
          }
        ) })
      ] })
    ] }) })
  ] });
}
export {
  LandingPage as default
};
