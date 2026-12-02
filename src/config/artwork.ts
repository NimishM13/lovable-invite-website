const originals = import.meta.glob<string>("../assets/*.webp", { eager: true, import: "default" });
const resized = import.meta.glob<string>("../assets/responsive/*.webp", {
  eager: true,
  import: "default",
});

/** Originals that are not 1536px wide (portrait paintings and the opening artwork). */
const originalWidths: Record<string, number> = {
  "wedding-cover": 1024,
  "ganesh-opening": 1024,
  mayra: 1088,
  "baarat-swaagat": 1088,
};

const sources = new Map(
  Object.entries(originals).map(([path, src]) => {
    const name = path.split("/").pop()?.replace(".webp", "");
    const small = resized[`../assets/responsive/${name}-480.webp`];
    const medium = resized[`../assets/responsive/${name}-800.webp`];
    const mobile = resized[`../assets/responsive/${name}-mobile.webp`];
    return [
      src,
      {
        srcSet:
          small && medium
            ? `${small} 480w, ${medium} 800w, ${src} ${(name && originalWidths[name]) ?? 1536}w`
            : undefined,
        mobile,
      },
    ];
  }),
);

export function artworkSources(src: string) {
  return sources.get(src);
}
