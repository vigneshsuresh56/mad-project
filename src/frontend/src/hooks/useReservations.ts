import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  CreateReservationRequest,
  Reservation,
  ReservationId,
} from "../types";
import { useActorInstance } from "./useAuth";

export function useMyReservations() {
  const { actor, isFetching } = useActorInstance();
  return useQuery<Reservation[]>({
    queryKey: ["reservations", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getUserReservations();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30 * 1000,
  });
}

export function useCreateReservation() {
  const { actor } = useActorInstance();
  const queryClient = useQueryClient();
  return useMutation<Reservation, Error, CreateReservationRequest>({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Not connected");
      return actor.createReservation(req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reservations"] });
      queryClient.invalidateQueries({ queryKey: ["spots"] });
    },
  });
}

export function useConfirmReservation() {
  const { actor } = useActorInstance();
  const queryClient = useQueryClient();
  return useMutation<
    Reservation,
    Error,
    { reservationId: ReservationId; paymentIntentId: string }
  >({
    mutationFn: async ({ reservationId, paymentIntentId }) => {
      if (!actor) throw new Error("Not connected");
      return actor.confirmReservation(reservationId, paymentIntentId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reservations"] });
    },
  });
}

export function useCancelReservation() {
  const { actor } = useActorInstance();
  const queryClient = useQueryClient();
  return useMutation<Reservation, Error, ReservationId>({
    mutationFn: async (reservationId) => {
      if (!actor) throw new Error("Not connected");
      return actor.cancelReservation(reservationId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reservations"] });
      queryClient.invalidateQueries({ queryKey: ["spots"] });
    },
  });
}
