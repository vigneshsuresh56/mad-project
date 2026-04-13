export type {
  ParkingSpot,
  Reservation,
  CreateReservationRequest,
  CreateSpotRequest,
  UpdateSpotRequest,
  SearchSpotsRequest,
  AuditEntry,
  AuditAction,
  SpotId,
  ReservationId,
  UserId,
  Timestamp,
} from "../backend.d";

export {
  Amenity,
  AvailabilityStatus,
  ReservationStatus,
  UserRole,
} from "../backend";

export interface UserProfile {
  name: string;
  phone?: string;
  licensePlate?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  principal: string | null;
  userRole: import("../backend").UserRole;
  login: () => Promise<void>;
  logout: () => Promise<void>;
}
