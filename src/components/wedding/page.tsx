import { useEffect, useRef, useState } from "react";
import { invites, weddingSettings, type InviteSide } from "@/config/wedding";
import { coupleNames, EditionProvider, invitationUrl } from "./edition";
import { Entry } from "./entry";
import { Invitation } from "./invitation";
import { BackgroundMusic, startMusic } from "./music";

/** Page <head> for an edition: title, description and link-preview tags. */
export function invitationHead(side: InviteSide) {
  const url = invitationUrl(invites[side]);
  const shareImage = `${weddingSettings.siteUrl}${weddingSettings.illustrations.coverWide}`;
  const [first, second] = coupleNames(invites[side]);
  const { dateText, tagline } = weddingSettings;
  return {
    meta: [
      { title: `${first} Weds ${second} — ${dateText}` },
      {
        name: "description",
        content: `You're invited to celebrate the wedding of ${first} and ${second}, ${dateText}. Two days of love, blessings and beautiful beginnings.`,
      },
      { name: "theme-color", content: "#F8F2E8" },
      { property: "og:title", content: `${first} Weds ${second}` },
      {
        property: "og:description",
        content: `${dateText} — ${tagline} Join us for our wedding celebrations.`,
      },
      { property: "og:type", content: "website" },
      ...(url ? [{ property: "og:url", content: url }] : []),
      { property: "og:image", content: shareImage },
      { property: "og:image:width", content: "1536" },
      { property: "og:image:height", content: "1024" },
      {
        property: "og:image:alt",
        content: "Illustrated Indian bride and groom beneath a floral palace arch",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: shareImage },
    ],
  };
}

/** The whole invitation (opening card, music and content) for one side. */
export function InvitationPage({ side }: { side: InviteSide }) {
  const [entered, setEntered] = useState(false);
  // Deep links (e.g. a shared #venues link) skip the intro and land on their section
  // once the entry screen has released the page.
  const deepLink = useRef<HTMLElement | null>(null);
  const music = useRef<HTMLAudioElement | null>(null);
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (target) {
      deepLink.current = target;
      setEntered(true);
    }
  }, []);
  useEffect(() => {
    if (!entered || !deepLink.current) return;
    const target = deepLink.current;
    deepLink.current = null;
    requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant" }));
  }, [entered]);
  const enter = () => {
    setEntered(true);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  return (
    <EditionProvider value={invites[side]}>
      {!entered && <Entry onEnter={enter} onGesture={() => void startMusic(music.current)} />}
      <BackgroundMusic audioRef={music} showControl={entered} />
      <div
        className={entered ? "invitation-entered" : "invitation-waiting"}
        inert={!entered}
        aria-hidden={!entered}
      >
        <Invitation />
      </div>
    </EditionProvider>
  );
}
