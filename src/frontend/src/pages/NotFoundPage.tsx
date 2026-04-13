import { Link } from "@tanstack/react-router";
import { ArrowLeft, MapPin, Search } from "lucide-react";
import { Layout } from "../components/Layout";
import { Button } from "../components/ui/ParkButton";

export default function NotFoundPage() {
  return (
    <Layout>
      <div
        className="min-h-[60vh] flex flex-col items-center justify-center text-center py-20"
        data-ocid="not-found-page"
      >
        {/* Animated parking meter illustration */}
        <div className="relative mb-8 animate-float-gentle">
          <div className="h-24 w-24 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
            <MapPin className="h-10 w-10 text-primary" />
          </div>
          <div className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-destructive/20 border border-destructive/30 flex items-center justify-center">
            <span className="text-sm font-bold text-destructive">!</span>
          </div>
        </div>

        <h1 className="text-6xl font-extrabold font-display text-foreground mb-3">
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            404
          </span>
        </h1>
        <h2 className="text-2xl font-semibold font-display text-foreground mb-3">
          This spot doesn't exist
        </h2>
        <p className="text-muted-foreground max-w-sm mx-auto mb-8 leading-relaxed">
          Looks like you drove into an empty lot. The page you're looking for
          has moved or doesn't exist.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 items-center">
          <Link to="/">
            <Button variant="primary" size="lg" data-ocid="not-found-home">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <Link to="/map">
            <Button variant="secondary" size="lg" data-ocid="not-found-map">
              <Search className="h-4 w-4" />
              Find Parking
            </Button>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
