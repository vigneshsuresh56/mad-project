import { Link } from "@tanstack/react-router";
import {
  Building2,
  Car,
  CheckCircle2,
  ChevronRight,
  Clock,
  MapPin,
  Navigation,
  QrCode,
  Shield,
  Star,
  Users,
  Zap,
} from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Layout } from "../components/Layout";
import { SpotCard } from "../components/SpotCard";
import { Button } from "../components/ui/ParkButton";
import { useListSpots } from "../hooks/useSpots";

/* ─── Data ─────────────────────────────────────────────────────────── */

const heroStats = [
  { value: "50,000+", label: "Parking Spots" },
  { value: "120+", label: "Cities" },
  { value: "2M+", label: "Reservations" },
];

const features = [
  {
    icon: Navigation,
    title: "Real-Time Availability",
    desc: "Live green/red indicators across 50k+ spots. Know what's open before you leave the driveway.",
    accent: "primary",
    delay: 0,
  },
  {
    icon: MapPin,
    title: "Smart Map Search",
    desc: "GPS-powered search finds the nearest open spot. Filter by price, amenities, and distance.",
    accent: "secondary",
    delay: 0.1,
  },
  {
    icon: QrCode,
    title: "Instant Booking",
    desc: "Reserve in one tap and receive a QR confirmation. Your spot waits — guaranteed.",
    accent: "accent",
    delay: 0.2,
  },
];

const steps = [
  {
    num: "01",
    icon: MapPin,
    title: "Search",
    desc: "Enter your destination or tap GPS. See all available spots on an interactive map in real time.",
  },
  {
    num: "02",
    icon: Car,
    title: "Reserve",
    desc: "Pick your spot, pick your time. Confirm in one tap — no registration fees, no surprises.",
  },
  {
    num: "03",
    icon: QrCode,
    title: "Park",
    desc: "Navigate straight to your reserved bay. Scan your QR at the gate and walk to your destination.",
  },
];

const testimonials = [
  {
    initials: "RM",
    name: "Rachel Morrison",
    role: "Daily Commuter",
    review:
      "I used to spend 20 minutes hunting for parking every morning. ParkSmart cut that to zero — I walk straight to my reserved spot.",
    stars: 5,
  },
  {
    initials: "DJ",
    name: "Daniel Jimenez",
    role: "Rideshare Driver",
    review:
      "As someone who parks 6+ hours daily, the cost savings with Premium paid for itself in week one. The map is insanely accurate.",
    stars: 5,
  },
  {
    initials: "SK",
    name: "Sophia Kim",
    role: "Event Planner",
    review:
      "I book parking for client events across the city. The partner integration is seamless and the support team is incredibly responsive.",
    stars: 5,
  },
  {
    initials: "TW",
    name: "Thomas Webb",
    role: "Business Traveler",
    review:
      "When I land at an unfamiliar airport, ParkSmart is the first app I open. 120+ cities and it works flawlessly everywhere.",
    stars: 5,
  },
];

const pricing = [
  {
    tier: "Free",
    price: "$0",
    period: "forever",
    desc: "Browse spots, explore the map, and plan your routes.",
    badge: null,
    cta: "Get Started",
    ctaVariant: "secondary" as const,
    ctaTo: "/map",
    features: [
      "Browse 50,000+ spots",
      "Real-time availability map",
      "Save favorite locations",
      "Mobile-optimized experience",
    ],
    excluded: ["Advance reservations", "Priority spots", "Partner discounts"],
  },
  {
    tier: "Premium",
    price: "$9.99",
    period: "per month",
    desc: "Unlimited bookings, priority access, and exclusive discounts.",
    badge: "Most Popular",
    cta: "Start Free Trial",
    ctaVariant: "hero" as const,
    ctaTo: "/map",
    features: [
      "Everything in Free",
      "Unlimited reservations",
      "QR confirmation codes",
      "Priority spot access",
      "Partner discount network",
      "24/7 concierge support",
    ],
    excluded: [],
  },
  {
    tier: "Partner",
    price: "Custom",
    period: "revenue share",
    desc: "List your parking lots and earn from every booking.",
    badge: null,
    cta: "Become a Partner",
    ctaVariant: "secondary" as const,
    ctaTo: "/partner",
    features: [
      "List unlimited lots",
      "Real-time occupancy dashboard",
      "Automated payouts",
      "API & hardware integration",
      "Revenue analytics",
      "Dedicated account manager",
    ],
    excluded: [],
  },
];

const footerLinks = {
  Product: [
    { label: "Find Parking", to: "/map" },
    { label: "My Bookings", to: "/dashboard" },
    { label: "Pricing", to: "/" },
    { label: "Mobile App", to: "/" },
  ],
  Company: [
    { label: "About Us", to: "/" },
    { label: "Careers", to: "/" },
    { label: "Blog", to: "/" },
    { label: "Partner With Us", to: "/partner" },
  ],
  Legal: [
    { label: "Privacy Policy", to: "/" },
    { label: "Terms of Service", to: "/" },
    { label: "Cookie Policy", to: "/" },
  ],
};

/* ─── Animated Counter ──────────────────────────────────────────────── */

function AnimatedStat({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="flex flex-col items-center text-center">
      <motion.p
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5, type: "spring" }}
        className="text-4xl sm:text-5xl font-extrabold font-display bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent shine-text"
        style={{
          backgroundImage:
            "linear-gradient(90deg, oklch(0.62 0.21 142), oklch(0.7 0.19 174), oklch(0.75 0.28 87), oklch(0.62 0.21 142))",
        }}
      >
        {value}
      </motion.p>
      <p className="text-sm text-muted-foreground mt-1 font-medium">{label}</p>
    </div>
  );
}

/* ─── Floating Pin ──────────────────────────────────────────────────── */

function FloatingPin({
  className,
  color = "primary",
  label,
}: {
  className: string;
  color?: "primary" | "secondary" | "accent";
  label?: string;
}) {
  const colorMap = {
    primary: "bg-primary/20 border-primary/40 text-primary shadow-primary/30",
    secondary:
      "bg-secondary/20 border-secondary/40 text-secondary shadow-secondary/30",
    accent: "bg-accent/20 border-accent/40 text-accent shadow-accent/30",
  };
  return (
    <div
      className={`absolute hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full border backdrop-blur-sm shadow-lg text-xs font-semibold pointer-events-none ${colorMap[color]} ${className}`}
    >
      <MapPin className="h-3 w-3" />
      {label && <span>{label}</span>}
      <span className="h-1.5 w-1.5 rounded-full bg-current pulse-subtle" />
    </div>
  );
}

/* ─── Stars ─────────────────────────────────────────────────────────── */

const STAR_POSITIONS = [1, 2, 3, 4, 5] as const;

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {STAR_POSITIONS.slice(0, count).map((pos) => (
        <Star key={pos} className="h-4 w-4 fill-accent text-accent" />
      ))}
    </div>
  );
}

/* ─── Page ──────────────────────────────────────────────────────────── */

export default function LandingPage() {
  const { data: spots = [] } = useListSpots();
  const featuredSpots = spots
    .filter((s) => s.status === "available")
    .slice(0, 3);

  const [heroLoaded, setHeroLoaded] = useState(false);

  return (
    <Layout fullWidth>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-background">
        {/* Mesh gradient layer */}
        <div className="absolute inset-0 mesh-gradient" />

        {/* Hero image with fade-in */}
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-parking-premium.dim_1400x900.jpg"
            alt=""
            aria-hidden="true"
            onLoad={() => setHeroLoaded(true)}
            className={`w-full h-full object-cover transition-opacity duration-1000 ${heroLoaded ? "opacity-30" : "opacity-0"}`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        {/* Ambient glow orbs */}
        <div className="absolute top-1/4 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-primary/8 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-secondary/8 blur-[100px] pointer-events-none" />

        {/* Floating pins */}
        <FloatingPin
          className="top-[20%] right-[15%] float-pin"
          color="primary"
          label="12 spots open"
        />
        <FloatingPin
          className="top-[35%] right-[28%] float-pin-delay-1"
          color="secondary"
          label="$8/hr"
        />
        <FloatingPin
          className="top-[60%] right-[10%] float-pin-delay-2"
          color="accent"
          label="EV Charging"
        />
        <FloatingPin
          className="top-[15%] right-[42%] float-pin-delay-3"
          color="primary"
          label="Reserved"
        />
        <FloatingPin
          className="top-[72%] right-[35%] float-pin-delay-4"
          color="secondary"
          label="5 spots open"
        />

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 pt-40">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Live badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary font-semibold mb-8 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-primary pulse-subtle" />
                50,000+ spots available right now
              </div>

              {/* Headline */}
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold font-display leading-[1.02] tracking-tight mb-6">
                <span className="text-foreground">Park Smarter.</span>
                <br />
                <span
                  className="shine-text bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, oklch(0.62 0.21 142), oklch(0.7 0.19 174), oklch(0.75 0.28 87), oklch(0.62 0.21 142))",
                    backgroundSize: "200% auto",
                  }}
                >
                  Arrive Faster.
                </span>
              </h1>

              {/* Sub */}
              <p className="text-xl sm:text-2xl text-muted-foreground leading-relaxed max-w-2xl mb-10">
                ParkSmart connects drivers to verified parking spots in real
                time. Reserve your spot before you leave — and walk straight in.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <Link to="/map">
                  <Button variant="hero" size="lg" data-ocid="hero-cta-find">
                    <MapPin className="h-5 w-5" />
                    Find Parking Now
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/partner">
                  <Button
                    variant="secondary"
                    size="lg"
                    data-ocid="hero-cta-partner"
                  >
                    <Building2 className="h-5 w-5" />
                    List Your Lot
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stats row pinned to bottom of hero */}
        <div className="absolute bottom-0 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-start gap-8 sm:gap-16 py-8 border-t border-border/30"
            >
              {heroStats.map(({ value, label }) => (
                <AnimatedStat key={label} value={value} label={label} />
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────────── */}
      <section className="bg-muted/20 border-y border-border/30 py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <p className="text-sm font-semibold text-primary tracking-widest uppercase mb-3">
              Why ParkSmart
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold font-display text-foreground mb-5">
              Smarter parking,{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                every time
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We've rebuilt urban parking from the ground up — one seamless,
              stress-free experience at a time.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map(({ icon: Icon, title, desc, accent, delay }) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="group relative p-8 bg-card border border-border rounded-3xl hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/8 transition-smooth overflow-hidden"
                data-ocid="feature-card"
              >
                {/* Glow on hover */}
                <div
                  className={`absolute -top-12 -right-12 h-32 w-32 rounded-full bg-${accent}/10 blur-3xl opacity-0 group-hover:opacity-100 transition-smooth`}
                />
                <div
                  className={`h-14 w-14 rounded-2xl bg-${accent}/15 border border-${accent}/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-smooth`}
                >
                  <Icon className={`h-7 w-7 text-${accent}`} />
                </div>
                <h3 className="text-xl font-bold font-display text-foreground mb-3">
                  {title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{desc}</p>
                {/* Live dot for first feature */}
                {accent === "primary" && (
                  <div className="flex items-center gap-1.5 mt-5">
                    <span className="h-2 w-2 rounded-full bg-primary pulse-subtle" />
                    <span className="text-xs text-primary font-medium">
                      Live data
                    </span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────── */}
      <section className="bg-background py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <p className="text-sm font-semibold text-secondary tracking-widest uppercase mb-3">
              How It Works
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold font-display text-foreground mb-5">
              Park in{" "}
              <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
                3 steps
              </span>
            </h2>
            <p className="text-lg text-muted-foreground">
              From search to parked in under a minute.
            </p>
          </motion.div>

          {/* Steps with connector line */}
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {/* Connector line */}
            <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-px bg-gradient-to-r from-primary/30 via-secondary/30 to-accent/30" />

            {steps.map(({ num, icon: Icon, title, desc }, i) => (
              <motion.div
                key={num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.18, duration: 0.6 }}
                className="flex flex-col items-center text-center"
              >
                {/* Circle */}
                <div className="relative mb-8 z-10">
                  <div className="h-24 w-24 rounded-full bg-gradient-to-br from-primary via-secondary to-accent p-0.5">
                    <div className="h-full w-full rounded-full bg-background flex items-center justify-center">
                      <Icon className="h-9 w-9 text-primary" />
                    </div>
                  </div>
                  <span className="absolute -bottom-2 -right-2 h-7 w-7 rounded-full bg-card border-2 border-primary text-primary text-xs font-black font-display flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-2xl font-bold font-display text-foreground mb-3">
                  {title}
                </h3>
                <p className="text-muted-foreground leading-relaxed max-w-xs">
                  {desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED SPOTS ───────────────────────────────────────── */}
      {featuredSpots.length > 0 && (
        <section className="bg-muted/20 border-y border-border/30 py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-end justify-between mb-12"
            >
              <div>
                <p className="text-sm font-semibold text-primary tracking-widest uppercase mb-2">
                  Available Now
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold font-display text-foreground">
                  Top spots near you
                </h2>
              </div>
              <Link to="/map">
                <Button
                  variant="ghost"
                  size="md"
                  data-ocid="hero-see-all"
                  className="hidden sm:flex"
                >
                  See all spots
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredSpots.map((spot, i) => (
                <motion.div
                  key={spot.id.toString()}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 }}
                >
                  <Link to="/map">
                    <SpotCard spot={spot} />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── TESTIMONIALS ─────────────────────────────────────────── */}
      <section className="bg-background py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm font-semibold text-accent tracking-widest uppercase mb-3">
              Trusted by Drivers
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold font-display text-foreground mb-4">
              What our community{" "}
              <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                says
              </span>
            </h2>
            <div className="flex items-center justify-center gap-2 mt-2">
              <Stars count={5} />
              <span className="text-muted-foreground text-sm font-medium">
                4.9 · 12,000+ reviews
              </span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map(({ initials, name, role, review, stars }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="p-6 bg-card border border-border rounded-2xl hover:border-primary/25 hover:shadow-xl hover:shadow-primary/5 transition-smooth"
                data-ocid="testimonial-card"
              >
                <Stars count={stars} />
                <p className="text-sm text-muted-foreground leading-relaxed mt-4 mb-5">
                  "{review}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-xs font-bold text-primary-foreground shrink-0">
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">
                      {name}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ──────────────────────────────────────────────── */}
      <section className="bg-muted/20 border-y border-border/30 py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm font-semibold text-primary tracking-widest uppercase mb-3">
              Simple Pricing
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold font-display text-foreground mb-5">
              Plans for every{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                driver
              </span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Start free. Upgrade when you need more.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {pricing.map(
              (
                {
                  tier,
                  price,
                  period,
                  desc,
                  badge,
                  cta,
                  ctaVariant,
                  ctaTo,
                  features: planFeatures,
                  excluded,
                },
                i,
              ) => (
                <motion.div
                  key={tier}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.6 }}
                  className={`relative p-8 rounded-3xl border transition-smooth ${
                    badge
                      ? "bg-gradient-to-b from-primary/10 to-card border-primary/30 shadow-2xl shadow-primary/15 scale-[1.03]"
                      : "bg-card border-border hover:border-primary/20"
                  }`}
                  data-ocid="pricing-card"
                >
                  {badge && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="px-4 py-1.5 bg-primary text-primary-foreground text-xs font-bold rounded-full shadow-lg shadow-primary/30">
                        {badge}
                      </span>
                    </div>
                  )}

                  <div className="mb-6">
                    <h3 className="text-lg font-bold font-display text-foreground mb-1">
                      {tier}
                    </h3>
                    <div className="flex items-baseline gap-1.5 mb-2">
                      <span className="text-4xl font-extrabold font-display text-foreground">
                        {price}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {period}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{desc}</p>
                  </div>

                  <Link to={ctaTo}>
                    <Button
                      variant={ctaVariant}
                      size="md"
                      className="w-full justify-center mb-8"
                      data-ocid={`pricing-cta-${tier.toLowerCase()}`}
                    >
                      {cta}
                    </Button>
                  </Link>

                  <ul className="space-y-3">
                    {planFeatures.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                        <span className="text-foreground">{f}</span>
                      </li>
                    ))}
                    {excluded.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2.5 text-sm opacity-40"
                      >
                        <div className="h-4 w-4 rounded-full border border-border shrink-0" />
                        <span className="text-muted-foreground line-through">
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────────── */}
      <section className="relative bg-background py-28 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[700px] rounded-full bg-primary/8 blur-[100px]" />
          <div className="absolute top-1/3 left-1/3 h-[300px] w-[400px] rounded-full bg-secondary/8 blur-[80px]" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary font-semibold mb-6">
              <Users className="h-4 w-4" />
              200,000+ drivers already parked smarter
            </div>
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold font-display text-foreground mb-6 leading-tight">
              Your next spot{" "}
              <span
                className="shine-text bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, oklch(0.62 0.21 142), oklch(0.7 0.19 174), oklch(0.75 0.28 87), oklch(0.62 0.21 142))",
                  backgroundSize: "200% auto",
                }}
              >
                is waiting.
              </span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Stop circling blocks. Start arriving confident. Reserve your spot
              in seconds — completely free to start.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/map">
                <Button variant="hero" size="lg" data-ocid="cta-banner-btn">
                  <MapPin className="h-5 w-5" />
                  Find a Spot Now
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/partner">
                <Button
                  variant="secondary"
                  size="lg"
                  data-ocid="cta-banner-partner"
                >
                  <Building2 className="h-5 w-5" />
                  List Your Lot
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── RICH FOOTER ──────────────────────────────────────────── */}
      <footer className="bg-card border-t border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-md shadow-primary/20">
                  <MapPin className="h-4.5 w-4.5 text-white" />
                </div>
                <span className="font-bold text-xl font-display text-foreground">
                  Park<span className="text-primary">Smart</span>
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                The smarter way to find, reserve, and navigate to parking —
                across 120+ cities worldwide.
              </p>
              <div className="flex items-center gap-1.5 mt-4">
                <div className="h-2 w-2 rounded-full bg-primary pulse-subtle" />
                <span className="text-xs text-primary font-medium">
                  Live in 120+ cities
                </span>
              </div>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([col, links]) => (
              <div key={col}>
                <h4 className="text-xs font-semibold text-foreground tracking-widest uppercase mb-5">
                  {col}
                </h4>
                <ul className="space-y-3">
                  {links.map(({ label, to }) => (
                    <li key={label}>
                      <Link
                        to={to}
                        className="text-sm text-muted-foreground hover:text-foreground transition-smooth"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-border/50">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} ParkSmart. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground">
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-smooth"
              >
                Built with love using caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </Layout>
  );
}
