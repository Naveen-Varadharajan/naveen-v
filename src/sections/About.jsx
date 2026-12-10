import { profile } from "../data/profile";
import Section from "../components/Section";

export default function About() {
  const { about } = profile;
  return (
    <Section id="about" title={about.title}>
      <div className="grid gap-10 md:grid-cols-12 md:gap-12">
        <div className="space-y-5 md:col-span-7">
          {about.paragraphs.map((p, i) => (
            <p key={i} className="max-w-prose text-lg leading-relaxed text-mute">
              {p}
            </p>
          ))}
          <p className="max-w-prose border-l-2 border-lime pl-5 text-lg leading-relaxed text-white">{about.goal}</p>
        </div>

        <dl className="crop h-fit border border-edge bg-panel p-6 md:col-span-5">
          {about.facts.map((f) => (
            <div key={f.label} className="flex justify-between gap-4 border-b border-edge py-4 first:pt-0 last:border-0 last:pb-0">
              <dt className="text-mute">{f.label}</dt>
              <dd className="text-right font-medium">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
