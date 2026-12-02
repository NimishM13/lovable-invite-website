import { createFileRoute, redirect } from "@tanstack/react-router";
import { invites } from "@/config/wedding";

/**
 * The bare address has no invitation of its own: it sends guests to the groom-side invite, so links
 * shared before the two editions existed keep working (browsers carry any #section along).
 */
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: invites.groom.path, replace: true });
  },
});
