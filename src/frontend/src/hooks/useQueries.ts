import { useMutation, useQuery } from "@tanstack/react-query";
import type { OrgType } from "../backend.d";
import { useActor } from "./useActor";

export function useIsOnWaitlist(email: string, enabled: boolean) {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isOnWaitlist", email],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isOnWaitlist(email);
    },
    enabled: !!actor && !isFetching && enabled && email.includes("@"),
  });
}

export function useAddToWaitlist() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      name,
      email,
      organization,
      orgType,
    }: {
      name: string;
      email: string;
      organization: string;
      orgType: OrgType;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addToWaitlist(name, email, organization, orgType);
    },
  });
}
