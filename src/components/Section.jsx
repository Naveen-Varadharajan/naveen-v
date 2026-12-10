export default function Section({ id, title, intro, children, className = "" }) {
  return (
    <section id={id} className={`scroll-mt-16 py-8 md:py-12 ${className}`}>
      <div className="mx-auto max-w-6xl px-5">
        {title && (
          <div className="mb-8 max-w-2xl md:mb-10">
            <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">{title}</h2>
            {intro && <p className="mt-3 leading-relaxed text-mute">{intro}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
