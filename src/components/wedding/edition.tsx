import { createContext, useContext } from "react";
import { invites, weddingSettings, type InviteEdition } from "@/config/wedding";

/** Which invitation (groom side or bride side) the page is rendering. Defaults to the groom side. */
const EditionContext = createContext<InviteEdition>(invites.groom);

export const EditionProvider = EditionContext.Provider;

export function useEdition() {
  return useContext(EditionContext);
}

/** Absolute public URL of an edition ("" when no siteUrl is configured). */
export function invitationUrl(edition: InviteEdition) {
  if (!weddingSettings.siteUrl) return "";
  return `${weddingSettings.siteUrl}${edition.path}`;
}

/** The couple's names in this edition's reading order (bride first on the bride side). */
export function coupleNames(edition: InviteEdition): [string, string] {
  const [first, second] = edition.familyOrder;
  return [weddingSettings[first], weddingSettings[second]];
}

export function useCoupleNames() {
  return coupleNames(useEdition());
}
