import { about } from "@/content/about";
import { LayerDiagram } from "./LayerDiagram";

export function About() {
  return (
    <>
      <section id="about" aria-labelledby="about-title" className="about edge relative">
        <div className="about-copy">
          <h2 id="about-title" data-reveal="lines" className="type-title">
            {about.title}
          </h2>
          <div data-reveal="group" className="about-text grid max-w-[36rem] gap-6 text-mist">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
      <LayerDiagram />
    </>
  );
}
