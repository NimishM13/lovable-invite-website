import { createFileRoute } from "@tanstack/react-router";
import { InvitationPage, invitationHead } from "@/components/wedding/page";

/** Bride-side (ladkiwale) invitation: bride's family first, Mayra and Baarat Swaagat in the schedule. */
export const Route = createFileRoute("/ladkiwale")({
  head: () => invitationHead("bride"),
  component: () => <InvitationPage side="bride" />,
});
