import { portraitUrls } from "../data/generatedArt.js";

export default function PixelSprite({ type = "elf", size = "md", label }) {
  return (
    <span className={`portrait-sprite portrait-sprite--${size} portrait-sprite--${type}`}>
      <img src={portraitUrls[type] ?? portraitUrls.elf} alt={label ?? `${type} portrait`} loading="lazy" />
    </span>
  );
}
