import { education, certifications } from "../data/education";
import Section from "../components/Section";

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="grid gap-12 md:grid-cols-12">
        <ol className="space-y-10 border-l border-edge pl-8 md:col-span-7">
          {education.map((e, i) => (
            <li key={i} className="relative">
              <span className="absolute -left-[37px] top-2 h-2.5 w-2.5 bg-lime" aria-hidden="true" />
              <p className="text-sm text-lime">{e.year}</p>
              <h3 className="mt-1 font-display text-2xl font-semibold">{e.degree}</h3>
              <p className="text-mute">{e.institution}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {e.coursework.map((c) => (
                  <li key={c} className="tag">{c}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="md:col-span-5">
          <h3 className="font-display text-2xl font-semibold">Certifications</h3>
          <ul className="mt-5 divide-y divide-edge border-y border-edge">
            {certifications.map((c, i) => (
              <li key={i} className="flex justify-between gap-4 py-4">
                <div>
                  <p className="font-medium">{c.name}</p>
                  <p className="text-sm text-mute">{c.issuer}</p>
                </div>
                <span className="text-sm text-mute">{c.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
