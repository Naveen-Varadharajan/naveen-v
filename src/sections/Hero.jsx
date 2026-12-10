import { ArrowDown, Download } from "lucide-react";
import { profile } from "../data/profile";
import SafeImage from "../components/SafeImage";
import SocialLinks from "../components/SocialLinks";

const delay = (ms) => ({ animationDelay: `${ms}ms` });

export default function Hero() {
  const strip = [...profile.marquee, ...profile.marquee];

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="grid-bg absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-10 pt-26 md:grid-cols-12 md:gap-10 md:pb-10 md:pt-26">
        <div className="md:col-span-7">
          <p className="rise text-xs font-semibold tracking-[0.2em] text-lime" style={delay(0)}>
            {profile.introTag}
          </p>
          <p className="rise mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl" style={delay(100)}>
            {profile.name}
          </p>
          <h1
            className="rise mt-2 font-display text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl"
            style={delay(200)}
          >
            {profile.headline[0]} <span className="text-mute">{profile.headline[1]}</span>
          </h1>
          <p className="rise mt-4 max-w-xl text-lg leading-relaxed text-mute" style={delay(350)}>
            {profile.heroText}
          </p>
          <div className="rise mt-6 flex flex-wrap gap-3" style={delay(450)}>
            <a href="#projects" className="btn btn-primary">
              Explore My Projects <ArrowDown size={16} />
            </a>
            <a href={profile.resumeFile} download className="btn btn-ghost">
              <Download size={16} /> Download Resume
            </a>
          </div>
          <div className="rise mt-5" style={delay(550)}>
            <SocialLinks />
          </div>
        </div>

        <div className="rise md:col-span-5" style={delay(300)}>
          <div className="crop mx-auto aspect-[4/5] w-full max-w-sm md:ml-auto">
            <div className="h-full w-full overflow-hidden border border-edge bg-panel">
              <SafeImage src={profile.profileImage} alt={`Portrait of ${profile.name}`} label="Your photo" />
            </div>
            <div className="absolute -bottom-5 left-4 flex items-center gap-3 border border-edge bg-ink px-4 py-3 text-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="ping absolute inline-flex h-full w-full rounded-full bg-lime" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-lime" />
              </span>
              {profile.availability}
            </div>
          </div>
        </div>
      </div>


      <div className="mb-6 overflow-hidden bg-lime py-3 text-ink" aria-label={profile.marquee.join(", ")}>
        <div className="marquee-track" aria-hidden="true">
          {strip.map((word, i) => (
            <span key={i} className="flex items-center font-display text-xl font-bold md:text-2xl">
              <span className="px-6">{word}</span>
              <span className="h-2.5 w-2.5 rotate-45 bg-ink" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
