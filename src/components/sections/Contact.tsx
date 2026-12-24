import { CopyEmail } from "@/components/ui/CopyEmail";
import { primaryButton } from "@/components/ui/button-styles";
import { ArrowOut, Download } from "@/components/ui/icons";
import { Magnetic } from "@/components/ui/Magnetic";
import { Still } from "@/components/ui/Still";
import { contact } from "@/content/contact";
import { cvs, profile, socials } from "@/content/profile";

const link = "group inline-flex min-h-11 items-center gap-2 transition-colors duration-300 hover:text-volt";

/** The closing scene. The sculpture returns as a horizon behind the copy. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative bg-ink">
      <div className="stage-slot-contact" data-stage-slot="contact">
        <Still name="horizon" width={1600} height={873} sizes="(min-width: 48rem) 75vw, 170vw" className="contact-still" />
      </div>

      <div className="contact-copy edge relative flex flex-col items-center pt-28 text-center md:pt-[max(7.5rem,16svh)]">
        <h2 id="contact-title" data-reveal="lines" className="type-title max-w-[15ch] text-[clamp(1.875rem,0.9rem+6vw,6.25rem)] leading-[0.98]">
          {contact.title}
        </h2>
        <div data-reveal="group" className="mt-7 flex flex-col items-center md:mt-9">
          <p className="type-lead max-w-[44rem] text-balance text-mist">
            {contact.text.map((part) => (
              <span key={part} className="text-balance max-sm:block">
                {part}{" "}
              </span>
            ))}
          </p>
          <Magnetic className="mt-9 md:mt-10">
            <a id="contact-button" href={`mailto:${profile.email}`} className={primaryButton("lg")}>
              Let’s Connect
            </a>
          </Magnetic>
        </div>
      </div>

      <div className="contact-foot edge relative">
        <dl className="contact-details">
          <div>
            <dt>Email</dt>
            <dd>
              <CopyEmail email={profile.email} />
            </dd>
          </div>
          <div>
            <dt>Profiles</dt>
            {socials.map(({ id, label, href }) => (
              <dd key={id}>
                <a href={href} target="_blank" rel="noopener noreferrer" className={link}>
                  {label}
                  <ArrowOut className="text-haze transition-[color,translate] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-volt" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </dd>
            ))}
          </div>
          <div>
            <dt>Download CV</dt>
            {cvs.map((cv) => (
              <dd key={cv.id}>
                <a href={cv.href} download={cv.fileName} className={link}>
                  {cv.label}
                  <Download className="text-haze transition-[color,translate] duration-300 group-hover:translate-y-0.5 group-hover:text-volt" />
                </a>
              </dd>
            ))}
          </div>
          <div>
            <dt>Location</dt>
            <dd className="flex min-h-11 items-center">{profile.location}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
