import { social } from "../data/social";
import ExtLink from "./ExtLink";
import BrandIcon from "./BrandIcons";

export default function SocialLinks({ withLabels = false }) {
  return (
    <ul className="flex flex-wrap items-center gap-3">
      {social.map((s) => (
        <li key={s.id}>
          <ExtLink
            href={s.url}
            aria-label={s.label}
            className="inline-flex items-center gap-2 rounded-md border border-edge p-2.5 text-mute transition-colors hover:border-lime hover:text-lime"
          >
            <BrandIcon name={s.id} />
            {withLabels && <span className="pr-1 text-sm">{s.label}</span>}
          </ExtLink>
        </li>
      ))}
    </ul>
  );
}
