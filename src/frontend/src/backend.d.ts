import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type SpotId = bigint;
export type Timestamp = bigint;
export interface CreateReservationRequest {
    startTime: Timestamp;
    durationHours: bigint;
    spotId: SpotId;
}
export interface Reservation {
    id: ReservationId;
    startTime: Timestamp;
    status: ReservationStatus;
    endTime: Timestamp;
    userId: UserId;
    createdAt: Timestamp;
    updatedAt: Timestamp;
    stripePaymentIntentId?: string;
    spotId: SpotId;
    totalPrice: number;
}
export interface SearchSpotsRequest {
    latitude?: number;
    amenities: Array<Amenity>;
    maxPrice?: number;
    longitude?: number;
    radiusKm?: number;
}
export type ReservationId = bigint;
export interface ParkingSpot {
    id: SpotId;
    status: AvailabilityStatus;
    latitude: number;
    photoUrls: Array<string>;
    ownerId: UserId;
    name: string;
    createdAt: Timestamp;
    pricePerHour: number;
    amenities: Array<Amenity>;
    isActive: boolean;
    updatedAt: Timestamp;
    totalSpots: bigint;
    longitude: number;
    availableSpots: bigint;
}
export interface AuditEntry {
    id: bigint;
    action: AuditAction;
    initiator: UserId;
    timestamp: Timestamp;
}
export type UserId = Principal;
export interface CreateSpotRequest {
    latitude: number;
    photoUrls: Array<string>;
    name: string;
    pricePerHour: number;
    amenities: Array<Amenity>;
    totalSpots: bigint;
    longitude: number;
}
export type AuditAction = {
    __kind__: "reservationCreated";
    reservationCreated: {
        spotId: SpotId;
        reservationId: ReservationId;
    };
} | {
    __kind__: "reservationConfirmed";
    reservationConfirmed: {
        reservationId: ReservationId;
    };
} | {
    __kind__: "spotCreated";
    spotCreated: {
        spotId: SpotId;
    };
} | {
    __kind__: "reservationCancelled";
    reservationCancelled: {
        reservationId: ReservationId;
    };
} | {
    __kind__: "spotUpdated";
    spotUpdated: {
        spotId: SpotId;
    };
} | {
    __kind__: "roleChanged";
    roleChanged: {
        target: UserId;
        newRole: string;
    };
} | {
    __kind__: "spotToggled";
    spotToggled: {
        isActive: boolean;
        spotId: SpotId;
    };
};
export interface UpdateSpotRequest {
    id: SpotId;
    latitude: number;
    photoUrls: Array<string>;
    name: string;
    pricePerHour: number;
    amenities: Array<Amenity>;
    totalSpots: bigint;
    longitude: number;
}
export enum Amenity {
    valetParking = "valetParking",
    security = "security",
    evCharging = "evCharging",
    covered = "covered",
    twentyFourHours = "twentyFourHours",
    handicapped = "handicapped"
}
export enum AvailabilityStatus {
    occupied = "occupied",
    available = "available",
    maintenance = "maintenance"
}
export enum ReservationStatus {
    active = "active",
    cancelled = "cancelled",
    pending = "pending",
    completed = "completed",
    confirmed = "confirmed"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    assignUserRole(target: UserId, role: UserRole): Promise<void>;
    cancelReservation(reservationId: ReservationId): Promise<Reservation>;
    confirmReservation(reservationId: ReservationId, stripePaymentIntentId: string): Promise<Reservation>;
    createReservation(req: CreateReservationRequest): Promise<Reservation>;
    createSpot(req: CreateSpotRequest): Promise<ParkingSpot>;
    getAuditLog(): Promise<Array<AuditEntry>>;
    getCallerUserRole(): Promise<UserRole>;
    getMySpots(): Promise<Array<ParkingSpot>>;
    getPartnerBookings(spotId: SpotId): Promise<Array<Reservation>>;
    getSpot(id: SpotId): Promise<ParkingSpot | null>;
    getUserReservations(): Promise<Array<Reservation>>;
    getUserRole(target: UserId): Promise<UserRole>;
    isCallerAdmin(): Promise<boolean>;
    searchSpots(req: SearchSpotsRequest): Promise<Array<ParkingSpot>>;
    toggleSpotActive(spotId: SpotId): Promise<ParkingSpot>;
    updateSpot(req: UpdateSpotRequest): Promise<ParkingSpot>;
}
