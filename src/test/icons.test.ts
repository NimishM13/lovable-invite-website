import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { Route as RootRoute } from "@/routes/__root";

type HeadLink = { rel?: string; href?: string };

const iconLinks = () => {
  const head = RootRoute.options.head as unknown as () => { links?: HeadLink[] };
  return (head().links ?? []).filter((link) => /icon/.test(link.rel ?? ""));
};

describe("Site icons", () => {
  it("links the wedding favicon, a PNG icon and an Apple touch icon", () => {
    expect(iconLinks().map((link) => link.rel)).toEqual(["icon", "icon", "apple-touch-icon"]);
  });

  it("serves every linked icon from public/ and never a Lovable asset", () => {
    for (const { href = "" } of iconLinks()) {
      expect(href).not.toMatch(/lovable/i);
      const file = href.split("?")[0];
      expect(existsSync(resolve("public", `.${file}`)), file).toBe(true);
    }
  });
});
