import { roles } from "@/content/experience";
import { TimeAxis } from "./TimeAxis";

/** Emphasises the figure a sentence is about, without pulling it out of context. */
function Point({ text }: { text: string }) {
  const [before, after] = text.split("25%");
  if (after === undefined) return text;
  return (
    <>
      {before}
      <strong className="font-semibold text-frost">25%</strong>
      {after}
    </>
  );
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="edge relative bg-ink py-24 md:py-32">
      <h2 id="experience-title" data-reveal="lines" className="type-title">
        Experience
      </h2>

      <div className="mt-12 grid gap-x-16 gap-y-14 md:mt-20 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] xl:gap-x-28">
        <TimeAxis />

        <ol className="grid">
          {roles.map((role) => (
            <li key={role.id} data-role={role.id} className="border-t border-line pt-8 pb-16 last:pb-0 md:pt-10 md:pb-24">
              <div data-reveal="group">
                <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
                  <h3 className="type-heading">{role.title}</h3>
                  <p className="text-mist">{role.period}</p>
                </div>
                <p className="mt-1.5 text-mist">
                  {role.company}
                  <span aria-hidden className="mx-2.5 text-haze">
                    /
                  </span>
                  {role.location}
                </p>
                <p className="type-lead mt-7 max-w-[40rem] text-pretty">{role.summary}</p>
                <ul className="mt-6 grid max-w-[44rem] gap-3.5">
                  {role.points.map((point) => (
                    <li key={point} className="point text-mist">
                      <Point text={point} />
                    </li>
                  ))}
                </ul>
                <p className="mt-7 max-w-[44rem] text-haze">
                  <span className="sr-only">Tools: </span>
                  {role.tools.join(", ")}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
