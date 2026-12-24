import { MetalPlates } from "@/components/ui/MetalPlates";
import { StackEngraving } from "@/components/ui/StackEngraving";
import { StackGlyph } from "@/components/ui/StackGlyph";
import { skillGroups } from "@/content/skills";

/** Six cards in the proportions of a payment card (ISO/IEC 7810 ID-1). On phones they stack like a wallet. */
export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="sheet edge pt-28 pb-24 md:pt-36 md:pb-32">
      <h2 id="skills-title" data-reveal="lines" className="type-title">
        Technical skills
      </h2>
      <MetalPlates className="mt-12 md:mt-16">
        <ul data-reveal="deal" className="wallet">
          {skillGroups.map(({ id, name, layer, tint, skills }, i) => (
            <li key={id} style={{ "--i": i } as React.CSSProperties}>
              <div className="plate skill-card" data-tint={tint}>
                <h3 className="text-xl leading-tight font-medium tracking-[-0.018em]">{name}</h3>
                <StackGlyph lit={layer} className="absolute top-4 right-4 h-8 w-7.5 text-(--tint) sm:hidden" />
                <StackEngraving lit={layer} className="absolute top-3 right-4 w-[31%] max-sm:hidden" />
                <ul className="skill-names" aria-label={`${name} skills`}>
                  {skills.map((skill, n) => (
                    <li key={skill} style={{ "--n": n } as React.CSSProperties}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </MetalPlates>
    </section>
  );
}
