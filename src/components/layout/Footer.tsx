import { profile } from "@/content/profile";

export function Footer() {
  return (
    <footer className="edge relative bg-ink">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-line py-6 text-haze">
        <p>© 2026 {profile.name}</p>
        <a href="#top" className="inline-flex min-h-11 items-center transition-colors duration-300 hover:text-frost">
          Back to top
        </a>
      </div>
    </footer>
  );
}
