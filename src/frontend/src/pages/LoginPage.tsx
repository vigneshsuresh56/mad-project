import { useNavigate } from "@tanstack/react-router";
import { Lock, MapPin, Shield, Zap } from "lucide-react";
import { useEffect } from "react";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { Button } from "../components/ui/ParkButton";
import { useAuth } from "../hooks/useAuth";

const features = [
  {
    icon: MapPin,
    title: "Find Instantly",
    desc: "Real-time availability across the city",
  },
  {
    icon: Zap,
    title: "Reserve in Seconds",
    desc: "Book your spot before you even leave",
  },
  {
    icon: Shield,
    title: "Secure & Verified",
    desc: "Every spot is verified and monitored",
  },
];

export default function LoginPage() {
  const { isAuthenticated, isLoading, login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) navigate({ to: "/dashboard" });
  }, [isAuthenticated, navigate]);

  if (isLoading)
    return <LoadingSpinner className="h-screen" text="Authenticating…" />;

  return (
    <div className="min-h-screen flex bg-background overflow-hidden">
      {/* Left panel — branding */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-card border-r border-border flex-col justify-between p-12 overflow-hidden">
        {/* Ambient background orbs */}
        <div className="absolute -top-40 -left-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-20 -right-20 h-60 w-60 rounded-full bg-secondary/10 blur-3xl" />

        <div className="relative">
          <div className="flex items-center gap-3 mb-12">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/30">
              <MapPin className="h-5 w-5 text-white" />
            </div>
            <span className="text-2xl font-bold font-display text-foreground">
              Park<span className="text-primary">Smart</span>
            </span>
          </div>

          <h1 className="text-4xl font-bold font-display text-foreground leading-tight mb-4">
            Smarter parking
            <br />
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              starts here.
            </span>
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-sm">
            Find, reserve, and navigate to available parking spots in real time.
          </p>
        </div>

        <div className="relative space-y-4">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex items-start gap-4 p-4 rounded-xl bg-muted/40 border border-border/60"
            >
              <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                <Icon className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-sm font-display text-foreground">
                  {title}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel — login */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        </div>

        <div className="relative w-full max-w-sm" data-ocid="login-card">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2.5 mb-8">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-md">
              <MapPin className="h-4 w-4 text-white" />
            </div>
            <span className="text-xl font-bold font-display text-foreground">
              Park<span className="text-primary">Smart</span>
            </span>
          </div>

          <div className="bg-card border border-border rounded-2xl p-8 shadow-2xl shadow-black/30">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                <Lock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h2 className="font-bold text-lg font-display text-foreground">
                  Welcome back
                </h2>
                <p className="text-xs text-muted-foreground">
                  Secure login via Internet Identity
                </p>
              </div>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              ParkSmart uses Internet Identity for passwordless, self-sovereign
              authentication. No email or password required.
            </p>

            <Button
              variant="hero"
              size="lg"
              onClick={login}
              loading={isLoading}
              className="w-full"
              data-ocid="login-button"
            >
              {!isLoading && <Lock className="h-4 w-4" />}
              Sign in with Internet Identity
            </Button>

            <p className="text-xs text-center text-muted-foreground mt-4">
              First time? You'll become admin automatically.
            </p>
          </div>

          {/* Trust indicators */}
          <div className="mt-6 flex items-center justify-center gap-6 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-primary" />
              End-to-end secure
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-secondary" />
              No passwords
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
