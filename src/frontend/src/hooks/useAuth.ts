import { useActor, useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import { UserRole } from "../types";

function useBackendActor() {
  return useActor(createActor);
}

export function useAuth() {
  const { identity, loginStatus, login, clear } = useInternetIdentity();
  const queryClient = useQueryClient();
  const { actor, isFetching: actorFetching } = useBackendActor();

  const isAuthenticated = !!identity;
  const isLoading = loginStatus === "logging-in" || actorFetching;
  const principal = identity?.getPrincipal().toString() ?? null;

  const { data: userRole = UserRole.guest } = useQuery<UserRole>({
    queryKey: ["userRole", principal],
    queryFn: async () => {
      if (!actor) return UserRole.guest;
      try {
        return await actor.getCallerUserRole();
      } catch {
        return UserRole.guest;
      }
    },
    enabled: !!actor && !actorFetching && isAuthenticated,
    staleTime: 5 * 60 * 1000,
  });

  const handleLogin = async () => {
    try {
      await login();
    } catch (error: unknown) {
      if (
        error instanceof Error &&
        error.message === "User is already authenticated"
      ) {
        await clear();
        setTimeout(() => login(), 300);
      }
    }
  };

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
  };

  return {
    isAuthenticated,
    isLoading,
    principal,
    userRole,
    loginStatus,
    login: handleLogin,
    logout: handleLogout,
    identity,
  };
}

export function useActorInstance() {
  return useActor(createActor);
}
