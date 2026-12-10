import { useCallback, useState } from "react";
import { designs, designCategories } from "../data/designs";
import Section from "../components/Section";
import SafeImage from "../components/SafeImage";
import Lightbox from "../components/Lightbox";

export default function Design() {
  const [filter, setFilter] = useState("All");
  const [openIndex, setOpenIndex] = useState(null);

  const visible = filter === "All" ? designs : designs.filter((d) => d.category === filter);

  const close = useCallback(() => setOpenIndex(null), []);
  const prev = useCallback(() => setOpenIndex((i) => (i - 1 + visible.length) % visible.length), [visible.length]);
  const next = useCallback(() => setOpenIndex((i) => (i + 1) % visible.length), [visible.length]);

  return (
    <Section
      id="design"
      title="Graphic design"
      intro="Posters, brand identities, social media and campaign work. Open to freelance projects."
    >
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter designs by category">
        {designCategories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            aria-pressed={filter === c}
            className={`rounded-md border px-4 py-2 text-sm font-medium transition-colors ${filter === c ? "border-lime bg-lime text-ink" : "border-edge text-mute hover:border-lime hover:text-lime"
              }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Masonry via CSS columns */}
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {visible.map((d, i) => (
          <button
            key={d.id}
            onClick={() => setOpenIndex(i)}
            aria-label={`Open ${d.title}`}
            className="group relative mb-4 block w-full break-inside-avoid overflow-hidden border border-edge text-left transition-colors hover:border-lime"
          >
            <div className={d.aspect}>
              <SafeImage src={d.src} alt={d.title} label={d.title} className="transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="absolute inset-x-0 bottom-0 translate-y-full bg-ink/90 p-4 transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0">
              <p className="font-display font-semibold">{d.title}</p>
              <p className="text-xs text-mute">{d.category}</p>
            </div>
          </button>
        ))}
      </div>

      {openIndex !== null && visible[openIndex] && (
        <Lightbox item={visible[openIndex]} onClose={close} onPrev={prev} onNext={next} />
      )}
    </Section>
  );
}
