import { RelitPanel } from "@/components/ui/RelitPanel";
import { projects } from "@/content/projects";
import { FdeProjects } from "./FdeProjects";

/** Full-height panels. On large screens each one slides over the last, which steps back into the dark. */
export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="edge relative bg-ink pt-24 pb-24 md:pt-32 md:pb-32">
      <h2 id="projects-title" data-reveal="lines" className="type-title">
        Featured projects
      </h2>
      <ol data-reveal="stack" className="project-stack mt-12 md:mt-16" style={{ "--count": projects.length } as React.CSSProperties}>
        {projects.map(({ id, name, kind, summary, points, tools, visualAlt }, i) => (
          <li key={id} style={{ "--i": i } as React.CSSProperties}>
            <RelitPanel
              render={id}
              alt={visualAlt}
              sizes="(min-width: 64rem) 66vw, 100vw"
              className="project-panel"
              visualClassName="project-visual"
            >
              <article aria-labelledby={`${id}-name`} className="project-copy">
                <header>
                  <h3 id={`${id}-name`} className="type-title text-wrap text-[clamp(2rem,1.2rem+2.4vw,3.5rem)]">
                    {name}
                  </h3>
                  <p className="mt-2.5 text-mist">{kind}</p>
                </header>
                <div>
                  <p className="type-lead text-[clamp(1.125rem,1rem+0.4vw,1.375rem)] text-pretty">{summary}</p>
                  <ul className="mt-5 grid gap-3">
                    {points.map((point) => (
                      <li key={point} className="point text-mist">
                        {point}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 font-medium">
                    <span className="sr-only">Built with </span>
                    {tools.join(", ")}
                  </p>
                </div>
              </article>
            </RelitPanel>
          </li>
        ))}
      </ol>
      <FdeProjects />
    </section>
  );
}
