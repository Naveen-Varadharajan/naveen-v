import { skills } from "../data/skills";
import Section from "../components/Section";

export default function Skills() {
  return (
    <Section id="skills" title="Skills and tools" intro="What I work with and what I'm learning next. Edit src/data/skills.js to match your own.">
      <div className="grid gap-px border border-edge bg-edge md:grid-cols-2">
        {skills.map((group, i) => (
          <div
            key={group.category}
            className={`bg-ink p-7 ${skills.length % 2 === 1 && i === skills.length - 1 ? "md:col-span-2" : ""}`}
          >
            <h3 className="font-display text-2xl font-semibold">{group.category}</h3>
            <p className="mt-1 text-sm text-mute">{group.note}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="rounded-md border border-edge px-3 py-1.5 text-sm transition-colors hover:border-lime hover:text-lime">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
