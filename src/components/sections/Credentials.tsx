import { MetalPlates } from "@/components/ui/MetalPlates";
import { RelitPanel } from "@/components/ui/RelitPanel";
import { courses, credentials } from "@/content/credentials";
import { CourseList } from "./CourseList";

export function Credentials() {
  const [award, ...studies] = credentials;

  return (
    <section id="credentials" aria-labelledby="credentials-title" className="edge relative bg-ink py-24 md:py-32">
      <h2 id="credentials-title" data-reveal="lines" className="type-title">
        Achievements & education
      </h2>

      <MetalPlates className="mt-12 md:mt-16">
        <div data-reveal="group" className="grid gap-5 lg:grid-cols-[1.45fr_1fr] lg:grid-rows-2">
          <div className="lg:row-span-2">
            <div className="plate" data-tint="blue">
              <RelitPanel
                render="medal"
                alt=""
                sizes="(min-width: 64rem) 30rem, 80vw"
                className="award"
                visualClassName="award-visual"
              >
                <div className="relative mt-auto max-w-[27rem]">
                  <h3 className="type-heading text-[clamp(1.75rem,1.2rem+1.8vw,2.75rem)]">{award.title}</h3>
                  <p className="mt-2 text-lg text-mist">{award.issuer}</p>
                  <p className="mt-4 text-mist">{award.detail}</p>
                </div>
              </RelitPanel>
            </div>
          </div>

          {studies.map(({ id, title, issuer, detail }) => (
            <div key={id}>
              <div className="plate flex min-h-52 flex-col justify-between gap-10 p-6 md:p-8" data-tint={id === "aws" ? "cyan" : "violet"}>
                <h3 className="type-heading">{title}</h3>
                <div>
                  <p>{issuer}</p>
                  <p className="mt-1 text-mist">{detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </MetalPlates>

      <div className="mt-20 md:mt-28">
        <div data-reveal="group" className="max-w-[40rem]">
          <h3 className="type-heading">Claude Academy</h3>
          <p className="mt-3 text-mist">
            Seven courses by Anthropic on Claude, Claude Code, agent skills and the Model Context Protocol, completed in December 2026.
          </p>
        </div>
        <CourseList courses={courses} />
      </div>
    </section>
  );
}
