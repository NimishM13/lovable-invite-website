import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { invites, ceremonies, weddingSettings } from "@/config/wedding";
import { coupleNames, EditionProvider, invitationUrl } from "@/components/wedding/edition";
import { Entry } from "@/components/wedding/entry";
import { invitationHead } from "@/components/wedding/page";
import { Timeline } from "@/components/wedding/celebrations";
import { Invitation } from "@/components/wedding/invitation";

const titles = (side: "groom" | "bride") =>
  ceremonies(invites[side].events).map((slot) => `${slot.event.day} ${slot.time} ${slot.title}`);

describe("Groom-side and bride-side invitations", () => {
  it("keeps the groom-side schedule unchanged", () => {
    expect(titles("groom")).toEqual([
      "23 8:00 AM Ganesh Pooja",
      "23 9:00 AM – 10:30 AM Chalk / Kalash",
      "23 11:30 AM onwards Sagai & Haldi Carnival",
      "23 8:00 PM onwards Sangeet & DJ",
      "24 10:00 AM Baarat",
      "24 1:30 PM Sacred Wedding Phere",
      "24 8:00 PM onwards Reception",
    ]);
  });

  it("adds Mayra and replaces Baarat with Baarat Swaagat (11:30 AM) on the bride side", () => {
    expect(titles("bride")).toEqual([
      "23 8:00 AM Ganesh Pooja",
      "23 9:00 AM – 10:30 AM Chalk / Kalash",
      "23 11:30 AM onwards Sagai & Haldi Carnival",
      "23 4:00 PM Mayra",
      "23 8:00 PM onwards Sangeet & DJ",
      "24 11:30 AM Baarat Swaagat",
      "24 1:30 PM Sacred Wedding Phere",
      "24 8:00 PM onwards Reception",
    ]);
    const all = ceremonies(invites.bride.events);
    expect(all.find((slot) => slot.title === "Mayra")?.start).toBe("2027-01-23T16:00:00+05:30");
    expect(all.find((slot) => slot.title === "Baarat Swaagat")?.start).toBe(
      "2027-01-24T11:30:00+05:30",
    );
    const starts = all.map((slot) => Date.parse(slot.start));
    expect(starts).toEqual([...starts].sort((a, b) => a - b));
  });

  it("lists the bride's family first on the bride side only", () => {
    expect(invites.groom.familyOrder).toEqual(["groom", "bride"]);
    expect(invites.bride.familyOrder).toEqual(["bride", "groom"]);
  });

  it("serves each side at its own URL and shares that URL", () => {
    expect(invites.groom.path).toBe("/ladkewale");
    expect(invites.bride.path).toBe("/ladkiwale");
    expect(invitationUrl(invites.groom)).toBe(`${weddingSettings.siteUrl}/ladkewale`);
    expect(invitationUrl(invites.bride)).toBe(`${weddingSettings.siteUrl}/ladkiwale`);
  });

  it("puts Sanjana's name first everywhere on the bride side only", () => {
    expect(coupleNames(invites.groom)).toEqual(["Nimish", "Sanjana"]);
    expect(coupleNames(invites.bride)).toEqual(["Sanjana", "Nimish"]);
    expect(invitationHead("groom").meta[0]).toEqual({
      title: "Nimish Weds Sanjana — 23–24 January 2027",
    });
    expect(invitationHead("bride").meta[0]).toEqual({
      title: "Sanjana Weds Nimish — 23–24 January 2027",
    });
    render(
      <EditionProvider value={invites.bride}>
        <Entry onEnter={() => undefined} />
      </EditionProvider>,
    );
    const names = screen.getByRole("heading", { level: 1 }).textContent ?? "";
    expect(names.indexOf("Sanjana")).toBeLessThan(names.indexOf("Nimish"));
  });

  it("offers no sharing controls on either side", () => {
    for (const side of ["groom", "bride"] as const) {
      const { unmount } = render(
        <EditionProvider value={invites[side]}>
          <Invitation />
        </EditionProvider>,
      );
      expect(document.getElementById("finale")).not.toBeNull();
      expect(screen.queryByRole("link", { name: /whatsapp/i })).toBeNull();
      expect(screen.queryByRole("button", { name: /share|copy/i })).toBeNull();
      unmount();
    }
  });

  it("renders the bride-side timeline from the bride-side events", () => {
    render(
      <EditionProvider value={invites.bride}>
        <Timeline />
      </EditionProvider>,
    );
    const timeline = screen.getByRole("region", { name: "The wedding timeline" });
    const links = within(timeline)
      .getAllByRole("link")
      .map((link) => link.textContent);
    expect(links).toContain("Mayra");
    expect(links).toContain("Baarat Swaagat");
    expect(links).not.toContain("Baarat");
  });
});
