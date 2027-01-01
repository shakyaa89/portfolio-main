"use client";

import { useRef } from "react";
import { ExternalLink, Github, X } from "lucide-react";
import { projects, type Project } from "@/data/projects";

function ProjectList({ items, compact = false }: { items: Project[]; compact?: boolean }) {
  return (
    <ol className="divide-y divide-line">
      {items.map((project, index) => (
        <li key={project.title} className="group grid grid-cols-[1.5rem_1fr] gap-2 py-3 first:pt-0">
          <span className="text-sm tabular-nums text-muted">{index + 1}</span>
          <article>
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-lg font-medium tracking-tight transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                {project.title}
              </h3>
              <p className="flex shrink-0 items-center gap-4 text-sm">
                {project.github && (
                  <a
                    data-magnetic
                    className="link inline-flex items-center"
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GitHub for ${project.title}`}
                    title={`GitHub for ${project.title}`}
                  >
                    <Github size={16} aria-hidden="true" />
                  </a>
                )}
                {project.link && (
                  <a
                    data-magnetic
                    className="link inline-flex items-center"
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Live demo of ${project.title}`}
                    title={`Live demo of ${project.title}`}
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                )}
              </p>
            </div>
            <p className="mt-1 text-sm text-muted">
              {compact ? project.summary ?? project.description : project.description}
            </p>
            <p className="mt-1 text-xs">{project.tech.join(" • ")}</p>
          </article>
        </li>
      ))}
    </ol>
  );
}

export default function Projects() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previewProjects = projects.slice(0, 2);

  return (
    <section aria-labelledby="projects">
      <div className="mb-3 flex items-center justify-between gap-4">
        <h2 id="projects" className="text-sm font-medium text-muted">Projects</h2>
        {projects.length > previewProjects.length && (
          <button
            type="button"
            data-magnetic
            className="link text-sm"
            aria-haspopup="dialog"
            aria-controls="all-projects"
            onClick={() => dialogRef.current?.showModal()}
          >
            View more
          </button>
        )}
      </div>
      <ProjectList items={previewProjects} compact />

      <dialog
        ref={dialogRef}
        id="all-projects"
        aria-labelledby="all-projects-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        className="projects-dialog fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-3xl overflow-hidden border border-line bg-paper p-0 text-ink shadow-2xl backdrop:bg-black/50"
      >
        <div className="flex max-h-[85dvh] flex-col">
          <header className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-7">
            <h2 id="all-projects-title" className="text-lg font-medium">All projects</h2>
            <button
              type="button"
              data-magnetic
              className="theme-toggle shrink-0"
              aria-label="Close projects dialog"
              onClick={() => dialogRef.current?.close()}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </header>
          <div className="overflow-y-auto px-5 py-5 sm:px-7">
            <ProjectList items={projects} />
          </div>
        </div>
      </dialog>
    </section>
  );
}
