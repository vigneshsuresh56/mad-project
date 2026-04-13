import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ParkingSpot, SearchSpotsRequest, SpotId } from "../types";
import { Amenity, AvailabilityStatus } from "../types";
import { useActorInstance } from "./useAuth";

const MOCK_SPOTS: ParkingSpot[] = [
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
      toString: () => "",
    } as never,
    createdAt: BigInt(Date.now()),
    updatedAt: BigInt(Date.now()),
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
      toString: () => "",
    } as never,
    createdAt: BigInt(Date.now()),
    updatedAt: BigInt(Date.now()),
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
      toString: () => "",
    } as never,
    createdAt: BigInt(Date.now()),
    updatedAt: BigInt(Date.now()),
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
      toString: () => "",
    } as never,
    createdAt: BigInt(Date.now()),
    updatedAt: BigInt(Date.now()),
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
      toString: () => "",
    } as never,
    createdAt: BigInt(Date.now()),
    updatedAt: BigInt(Date.now()),
  },
  {
    id: 6n,
    name: "Arts District Secure Lot",
    latitude: 40.73,
    longitude: -74.0,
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
      toString: () => "",
    } as never,
    createdAt: BigInt(Date.now()),
    updatedAt: BigInt(Date.now()),
  },
];

export function useSearchSpots(req: SearchSpotsRequest) {
  const { actor, isFetching } = useActorInstance();
  return useQuery<ParkingSpot[]>({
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
    staleTime: 30 * 1000,
  });
}

export function useListSpots() {
  const { actor, isFetching } = useActorInstance();
  return useQuery<ParkingSpot[]>({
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
    staleTime: 30 * 1000,
  });
}

export function useGetSpot(id: SpotId | null) {
  const { actor, isFetching } = useActorInstance();
  return useQuery<ParkingSpot | null>({
    queryKey: ["spot", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      try {
        return await actor.getSpot(id);
      } catch {
        return MOCK_SPOTS.find((s) => s.id === id) ?? null;
      }
    },
    enabled: !!id && !isFetching,
  });
}
