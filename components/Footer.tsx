import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex h-11 max-w-6xl items-center justify-between px-6 text-xs text-muted">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p>{site.location}</p>
      </div>
    </footer>
  );
}
