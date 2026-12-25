import { CvDownload } from "@/components/ui/CvDownload";
import { ArrowDown, GitHub, LinkedIn } from "@/components/ui/icons";
import { Magnetic } from "@/components/ui/Magnetic";
import { primaryButton } from "@/components/ui/button-styles";
import { Still } from "@/components/ui/Still";
import { profile, socials } from "@/content/profile";

const SOCIAL_ICONS = { linkedin: LinkedIn, github: GitHub };

export function Hero() {
  const [first, last] = profile.name.split(" ");
  const [role, focus] = profile.headline.split(" | ");

  return (
    <section id="top" className="hero relative flex min-h-svh flex-col justify-end pb-[max(1.25rem,3.4svh)]">
      <Still name="closed" width={1400} height={1400} sizes="(min-width: 48rem) 60vh, 90vw" className="hero-still" />
      <div className="edge">
        <div className="@container">
          <h1 className="type-name hero-name text-[22.2cqw] text-frost md:text-[11.55cqw]">
            <span className="hero-line">
              <span>{first}</span>
            </span>{" "}
            <span className="hero-line">
              <span style={{ animationDelay: "90ms" }}>{last}</span>
            </span>
          </h1>
        </div>

        <div className="hero-rise mt-5 grid gap-x-12 gap-y-6 md:mt-8 xl:grid-cols-[minmax(0,33rem)_1fr] xl:items-end">
          <div>
            {/* One line from `sm` up. On phones it breaks at the bar, which is then hidden. */}
            <p className="text-lg leading-snug font-medium tracking-[-0.018em] text-frost sm:text-[1.375rem]">
              <span className="max-sm:block">{role}</span>
              <span className="max-sm:hidden"> | </span>
              <span className="max-sm:block">{focus}</span>
            </p>
            <p className="mt-2.5 text-pretty text-mist md:mt-3 md:text-lg">{profile.intro}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 xl:justify-end">
            <Magnetic className="max-sm:flex-1">
              <a href="#projects" className={`${primaryButton()} max-sm:w-full`}>
                Explore My Work
                <ArrowDown className="max-sm:hidden" />
              </a>
            </Magnetic>
            <Magnetic className="max-sm:flex-1">
              <CvDownload opens="up" className="max-sm:w-full" />
            </Magnetic>
            <ul className="flex gap-1 max-sm:-ml-3 max-sm:basis-full">
              {socials.map(({ id, label, href }) => {
                const Icon = SOCIAL_ICONS[id];
                return (
                  <li key={id}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${label} profile (opens in a new tab)`}
                      className="grid size-12 place-items-center rounded-full text-mist transition-colors duration-300 hover:bg-plate-high/70 hover:text-frost"
                    >
                      <Icon />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
