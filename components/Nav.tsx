import { site } from "@/data/site";
import ThemeToggle from "@/components/ThemeToggle";
import { Github, Linkedin } from "lucide-react";

export default function Nav() {
  return (
    <header className="border-b border-line">
      <nav aria-label="Primary" className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <a data-magnetic href="#main" className="text-sm font-semibold tracking-tight">SS.</a>
        <ul className="flex items-center gap-5 text-sm text-muted sm:gap-7">
          <li>
            <a data-magnetic className="transition-colors hover:text-ink" href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
              <Github size={18} aria-hidden="true" />
            </a>
          </li>
          <li>
            <a data-magnetic className="transition-colors hover:text-ink" href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
              <Linkedin size={18} aria-hidden="true" />
            </a>
          </li>
          <li><a data-magnetic className="link text-ink" href={site.resume} target="_blank" rel="noopener noreferrer" download>Resume</a></li>
          <li><ThemeToggle /></li>
        </ul>
      </nav>
    </header>
  );
}
