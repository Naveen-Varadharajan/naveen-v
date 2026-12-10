import { useEffect, useRef } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import SafeImage from "./SafeImage";

export default function Lightbox({ item, onClose, onPrev, onNext }) {
  const closeRef = useRef(null);

  // On open: lock page scroll and focus the close button. On close: restore both.
  useEffect(() => {
    const trigger = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      trigger?.focus?.();
    };
  }, []);

  // Escape closes; arrows move between works
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onPrev, onNext]);

  const navBtn = "absolute top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center border border-edge bg-ink/80 hover:border-lime hover:text-lime";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-50 grid place-items-center bg-black/90 p-4"
      onClick={onClose}
    >
      <div className="relative w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
        <div className={`${item.aspect} mx-auto max-h-[75vh] overflow-hidden border border-edge`}>
          <SafeImage src={item.src} alt={item.title} label={item.title} className="!object-contain" />
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <h3 className="font-display text-xl font-semibold">{item.title}</h3>
          <span className="text-sm text-mute">{item.category}</span>
        </div>
        <button ref={closeRef} onClick={onClose} aria-label="Close preview" className="absolute -top-14 right-0 grid h-11 w-11 place-items-center border border-edge hover:border-lime hover:text-lime">
          <X size={20} />
        </button>
        <button onClick={onPrev} aria-label="Previous design" className={`${navBtn} -left-3 md:-left-16`}><ChevronLeft size={20} /></button>
        <button onClick={onNext} aria-label="Next design" className={`${navBtn} -right-3 md:-right-16`}><ChevronRight size={20} /></button>
      </div>
    </div>
  );
}
