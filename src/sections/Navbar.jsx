import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { profile } from "../data/profile";
import { navigation } from "../data/navigation";
import useActiveSection from "../hooks/useActiveSection";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(navigation.map((n) => n.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const linkClass = (id) =>
    `text-sm transition-colors hover:text-lime ${active === id ? "text-lime" : "text-mute"}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || open ? "border-b border-edge bg-ink/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <a href="#home" className="flex items-center gap-2 font-display text-lg font-bold">
          <span className="grid h-8 w-8 place-items-center bg-lime text-sm text-ink">{profile.logo}</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {navigation.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className={linkClass(n.id)} aria-current={active === n.id ? "true" : undefined}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={profile.resumeFile} download className="btn btn-ghost hidden !py-2 md:inline-flex">
            <Download size={16} /> Resume
          </a>
          <button
            className="grid h-10 w-10 place-items-center rounded-md border border-edge md:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-edge bg-ink md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3">
            {navigation.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={() => setOpen(false)} className={`block py-3 text-base ${linkClass(n.id)}`}>
                  {n.label}
                </a>
              </li>
            ))}
            <li className="py-3">
              <a href={profile.resumeFile} download className="btn btn-primary w-full">
                <Download size={16} /> Download resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
