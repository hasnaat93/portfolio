import type { Metadata } from "next";
import Link from "next/link";
import { primaryButton } from "@/components/ui/button-styles";
import { StackGlyph } from "@/components/ui/StackGlyph";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="edge flex min-h-svh flex-col items-start justify-center">
      <StackGlyph className="h-14 w-13" />
      <h1 className="type-title mt-8">This page does not exist</h1>
      <p className="type-lead mt-4 text-pretty text-mist">The address may be mistyped. Everything on this site is on the home page.</p>
      <Link href="/" className={`${primaryButton()} mt-9`}>
        Go to the home page
      </Link>
    </main>
  );
}
