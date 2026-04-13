import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  CreateSpotRequest,
  ParkingSpot,
  Reservation,
  SpotId,
  UpdateSpotRequest,
} from "../types";
import { useActorInstance } from "./useAuth";

export function useMySpots() {
  const { actor, isFetching } = useActorInstance();
  return useQuery<ParkingSpot[]>({
    queryKey: ["partner", "spots"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMySpots();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30 * 1000,
  });
}

export function usePartnerBookings(spotId: SpotId | null) {
  const { actor, isFetching } = useActorInstance();
  return useQuery<Reservation[]>({
    queryKey: ["partner", "bookings", spotId?.toString()],
    queryFn: async () => {
      if (!actor || spotId === null) return [];
      return actor.getPartnerBookings(spotId);
    },
    enabled: !!actor && !isFetching && spotId !== null,
  });
}

export function useCreateSpot() {
  const { actor } = useActorInstance();
  const queryClient = useQueryClient();
  return useMutation<ParkingSpot, Error, CreateSpotRequest>({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Not connected");
      return actor.createSpot(req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["partner", "spots"] });
      queryClient.invalidateQueries({ queryKey: ["spots"] });
    },
  });
}

export function useUpdateSpot() {
  const { actor } = useActorInstance();
  const queryClient = useQueryClient();
  return useMutation<ParkingSpot, Error, UpdateSpotRequest>({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateSpot(req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["partner", "spots"] });
      queryClient.invalidateQueries({ queryKey: ["spots"] });
    },
  });
}

export function useToggleSpotActive() {
  const { actor } = useActorInstance();
  const queryClient = useQueryClient();
  return useMutation<ParkingSpot, Error, SpotId>({
    mutationFn: async (spotId) => {
      if (!actor) throw new Error("Not connected");
      return actor.toggleSpotActive(spotId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["partner", "spots"] });
      queryClient.invalidateQueries({ queryKey: ["spots"] });
    },
  });
}
