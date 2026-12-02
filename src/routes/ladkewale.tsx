import { createFileRoute } from "@tanstack/react-router";
import { InvitationPage, invitationHead } from "@/components/wedding/page";

/** Groom-side (ladkewale) invitation. */
export const Route = createFileRoute("/ladkewale")({
  head: () => invitationHead("groom"),
  component: () => <InvitationPage side="groom" />,
});
