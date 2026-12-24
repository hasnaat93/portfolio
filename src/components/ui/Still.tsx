import Image from "next/image";

type Props = {
  name: "closed" | "open" | "horizon";
  width: number;
  height: number;
  sizes: string;
  alt?: string;
  className?: string;
};

/**
 * A photograph of the sculpture for visitors who don't get the live one: reduced motion, data saver, no WebGL or
 * no JavaScript. CSS hides it while the live stage runs, and a hidden lazy image is never downloaded.
 */
export function Still({ name, alt = "", className = "", ...size }: Props) {
  return (
    <div className={`still ${className}`}>
      <Image src={`/renders/stack-${name}.webp`} alt={alt} loading="lazy" quality={85} {...size} />
    </div>
  );
}
