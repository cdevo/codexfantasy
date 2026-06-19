const base = "https://image.pollinations.ai/prompt/";

function imageUrl(prompt, { width, height, seed }) {
  const params = new URLSearchParams({
    width: String(width),
    height: String(height),
    seed: String(seed),
    nologo: "true",
    enhance: "true",
  });

  return `${base}${encodeURIComponent(prompt)}?${params.toString()}`;
}

export const portraitUrls = {
  elf: imageUrl(
    [
      "premium modern indie fantasy portrait icon",
      "elegant woodland elf",
      "bright readable luminous portrait",
      "soft ivory and pale teal background",
      "warm gold rim light",
      "clear face and silhouette",
      "high key fantasy card art",
      "expressive readable small website card art",
      "not dark",
      "not low contrast",
      "no text no UI",
    ].join(", "),
    { width: 640, height: 640, seed: 9201 },
  ),
  dwarf: imageUrl(
    [
      "premium modern indie fantasy portrait icon",
      "sturdy dwarf smith",
      "warm gold forge light teal accent",
      "dark charcoal background",
      "expressive readable small website card art",
      "no text no UI",
    ].join(", "),
    { width: 640, height: 640, seed: 9102 },
  ),
  hobbit: imageUrl(
    [
      "premium modern indie fantasy portrait icon",
      "cozy hobbit traveler",
      "warm lantern light muted green cloak",
      "dark charcoal background",
      "expressive readable small website card art",
      "no text no UI",
    ].join(", "),
    { width: 640, height: 640, seed: 9103 },
  ),
  ranger: imageUrl(
    [
      "premium modern indie fantasy portrait icon",
      "hooded human ranger",
      "teal moonlight gold rim light",
      "dark charcoal background",
      "expressive readable small website card art",
      "no text no UI",
    ].join(", "),
    { width: 640, height: 640, seed: 9104 },
  ),
};
