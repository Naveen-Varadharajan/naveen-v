import { ExternalLink } from "lucide-react";
import { projects } from "../data/projects";
import Section from "../components/Section";
import SafeImage from "../components/SafeImage";
import ExtLink from "../components/ExtLink";
import BrandIcon from "../components/BrandIcons";

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Featured projects"
      intro="Sample projects shown as placeholders. Replace them in src/data/projects.js with your own work."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <article key={p.id} className="group flex flex-col border border-edge bg-panel transition-colors duration-300 hover:border-lime">
            <div className="aspect-[16/10] overflow-hidden border-b border-edge">
              <SafeImage
                src={p.image}
                alt={`${p.title} screenshot`}
                label={p.title}
                className="transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-mute">{p.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="tag">{t}</li>
                ))}
              </ul>
              <div className="mt-auto flex gap-5 pt-6 text-sm font-medium">
                <ExtLink href={p.github} className="inline-flex items-center gap-2 hover:text-lime" aria-label={`${p.title} on GitHub`}>
                  <BrandIcon name="github" size={16} /> Code
                </ExtLink>
                {p.demo && (
                  <ExtLink href={p.demo} className="inline-flex items-center gap-2 hover:text-lime" aria-label={`${p.title} live demo`}>
                    <ExternalLink size={16} /> Live demo
                  </ExtLink>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
