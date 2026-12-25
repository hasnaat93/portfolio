import { ArrowOut, GitHub } from "@/components/ui/icons";
import { codeUrl, demoUrl, fdeIntro, fdeProjects } from "@/content/fde-projects";

const link =
  "inline-flex min-h-11 scroll-mb-8 items-center gap-2 rounded-full border border-line-strong px-5 text-base transition-colors duration-300 ease-out-soft hover:border-frost/60 hover:bg-plate-high/70";

/** A compact index of the five forward deployed projects. Each one has its own repository and hosted demo. */
export function FdeProjects() {
  return (
    <div className="mt-20 md:mt-28">
      <div data-reveal="group" className="max-w-[40rem]">
        <h3 id="fde-title" className="type-heading">
          Forward deployed & agentic engineering
        </h3>
        <p className="mt-3 text-mist text-pretty">{fdeIntro}</p>
      </div>

      <ol aria-labelledby="fde-title" data-reveal="group" className="mt-10 border-b border-line md:mt-12">
        {fdeProjects.map(({ id, name, kind, problem, points, tools }, i) => (
          <li
            key={id}
            className="grid border-t border-line py-9 md:py-11 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:grid-rows-[auto_1fr] md:gap-x-10 lg:gap-x-16 xl:gap-x-24"
          >
            <div>
              <p aria-hidden className="mb-4 text-haze tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h4 className="type-heading">{name}</h4>
              <p className="mt-1.5 text-mist">{kind}</p>
              <p className="mt-5 max-w-[30rem] text-lg text-pretty">{problem}</p>
            </div>

            <div className="mt-6 md:row-span-2 md:mt-9.5">
              <ul className="grid gap-3.5">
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

            <p className="mt-7 flex flex-wrap gap-3 md:self-start">
              <a href={demoUrl(id)} target="_blank" rel="noopener noreferrer" className={link}>
                Live demo
                <span className="sr-only"> of {name} (opens in a new tab)</span>
                <ArrowOut />
              </a>
              <a href={codeUrl(id)} target="_blank" rel="noopener noreferrer" className={link}>
                <GitHub />
                Code
                <span className="sr-only"> for {name} on GitHub (opens in a new tab)</span>
              </a>
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
