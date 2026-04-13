import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import { Building2, LayoutDashboard, MapPin, Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { UserRole } from "../types";
import { Button } from "./ui/ParkButton";

interface LayoutProps {
  children: React.ReactNode;
  className?: string;
  fullWidth?: boolean;
}

const navLinks = [
  { to: "/map", label: "Find Parking", icon: MapPin },
  {
    to: "/dashboard",
    label: "My Bookings",
    icon: LayoutDashboard,
    requireAuth: true,
  },
  { to: "/partner", label: "Partner", icon: Building2 },
];

function NavLink({
  to,
  label,
  icon: Icon,
  active,
}: { to: string; label: string; icon: typeof MapPin; active: boolean }) {
  return (
    <Link
      to={to}
      className={cn(
        "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-smooth",
        active
          ? "text-foreground bg-muted/60"
          : "text-muted-foreground hover:text-foreground hover:bg-muted/40",
      )}
      data-ocid="nav-link"
    >
      <Icon className="h-4 w-4" />
      {label}
    </Link>
  );
}

export function Layout({
  children,
  className,
  fullWidth = false,
}: LayoutProps) {
  const { isAuthenticated, userRole, login, logout, isLoading } = useAuth();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card/90 backdrop-blur-xl border-b border-border/60 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group"
              data-ocid="nav-logo"
            >
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-md shadow-primary/20">
                <MapPin className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold text-lg font-display text-foreground group-hover:text-primary transition-smooth">
                Park<span className="text-primary">Smart</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav
              className="hidden md:flex items-center gap-1"
              aria-label="Main navigation"
            >
              {navLinks.map(({ to, label, icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  label={label}
                  icon={icon}
                  active={currentPath.startsWith(to)}
                />
              ))}
            </nav>

            {/* Auth controls */}
            <div className="hidden md:flex items-center gap-3">
              {isAuthenticated && userRole === UserRole.admin && (
                <span className="px-2 py-0.5 bg-accent/20 text-accent text-xs font-semibold rounded-full border border-accent/30">
                  Admin
                </span>
              )}
              {isAuthenticated ? (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={logout}
                  data-ocid="nav-logout"
                >
                  Sign out
                </Button>
              ) : (
                <Button
                  variant="primary"
                  size="sm"
                  loading={isLoading}
                  onClick={login}
                  data-ocid="nav-login"
                >
                  Sign in
                </Button>
              )}
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-smooth"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              data-ocid="nav-mobile-toggle"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile nav drawer */}
        {mobileOpen && (
          <div
            className="md:hidden border-t border-border/60 bg-card/95 backdrop-blur-xl"
            data-ocid="nav-mobile-menu"
          >
            <div className="max-w-7xl mx-auto px-4 py-3 space-y-1">
              {navLinks.map(({ to, label, icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  label={label}
                  icon={icon}
                  active={currentPath.startsWith(to)}
                />
              ))}
              <div className="pt-2 border-t border-border/60 mt-2">
                {isAuthenticated ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={logout}
                    className="w-full justify-center"
                    data-ocid="nav-mobile-logout"
                  >
                    Sign out
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    size="sm"
                    loading={isLoading}
                    onClick={login}
                    className="w-full justify-center"
                    data-ocid="nav-mobile-login"
                  >
                    Sign in with Internet Identity
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className={cn("flex-1", className)}>
        <div
          className={
            fullWidth ? "" : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
          }
        >
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border/60 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-md bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <MapPin className="h-3 w-3 text-white" />
              </div>
              <span className="text-sm font-medium font-display text-muted-foreground">
                ParkSmart
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()}.{" "}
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
    </div>
  );
}
