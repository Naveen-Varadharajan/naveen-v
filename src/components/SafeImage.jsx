import { useState } from "react";

// Shows your image; if the file is missing, shows a designed fallback instead of a broken icon.
export default function SafeImage({ src, alt, label, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    // Position the glow differently per label so fallbacks don't all look identical
    const seed = [...(label || alt || "x")].reduce((a, c) => a + c.charCodeAt(0), 0);
    const x = 15 + ((seed * 37) % 70);
    const y = 15 + ((seed * 53) % 70);
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex h-full w-full items-end overflow-hidden bg-panel p-4 ${className}`}
        style={{ backgroundImage: `radial-gradient(circle at ${x}% ${y}%, rgba(198,255,46,.22), transparent 55%)` }}
      >
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(#2a2d24 1px, transparent 1px), linear-gradient(90deg, #2a2d24 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative">
          <p className="font-display text-lg font-semibold leading-tight text-white/90">{label || alt}</p>
          <p className="mt-1 text-xs text-mute">Image placeholder</p>
        </div>
      </div>
    );
  }
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`h-full w-full object-cover ${className}`} />;
}
