import { profile } from "../data/profile";
import { navigation } from "../data/navigation";
import SocialLinks from "../components/SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-edge">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-bold">{profile.name}</p>
          <p className="mt-2 max-w-xs text-sm text-mute">{profile.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-2 text-sm text-mute">
            {navigation.map((n) => (
              <li key={n.id}><a href={`#${n.id}`} className="hover:text-lime">{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="md:justify-self-end"><SocialLinks /></div>
      </div>
      <p className="border-t border-edge py-5 text-center text-sm text-mute">
        Design . Develop . Explore . Repeat
      </p>
    </footer>
  );
}
