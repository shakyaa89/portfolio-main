import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { site } from "@/data/site";
import { skills } from "@/data/skills";
import { projects } from "@/data/projects";
import { experience, education } from "@/data/experience";
import { ExternalLink, Github } from "lucide-react";

const h2 = "mb-3 text-sm font-medium text-muted";

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Nav />
      <main id="main" className="mx-auto grid w-full max-w-6xl flex-1 content-center gap-10 px-6 py-8 lg:grid-cols-[5fr_6fr] lg:gap-16">
        {/* Left: introduction */}
        <div className="flex flex-col justify-center">
          <p className="text-sm text-muted">{site.role}</p>
          <h1 className="mt-2 text-[clamp(2.75rem,9vh,5.5rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
            {site.name}
          </h1>
          <p className="mt-5 max-w-[38ch] text-lg leading-snug tracking-tight text-muted">{site.intro}</p>
          <p className="mt-4 max-w-[52ch] text-sm text-muted">{site.about[0]}</p>

          <section aria-labelledby="edu" className="mt-6 border-t border-line pt-4">
            <h2 id="edu" className={h2}>Education</h2>
            <ul className="space-y-1 text-sm">
              {education.map((e) => (
                <li key={e.title} className="grid grid-cols-[9rem_1fr] gap-4">
                  <span className="text-muted">{e.period}</span>
                  <span>{e.title}, {e.organisation}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="contact" className="mt-6 border-t border-line pt-4">
            <h2 id="contact" className={h2}>Contact</h2>
            <p className="max-w-[52ch] text-sm text-muted">{site.availability}</p>
            <p className="mt-2"><a className="link" href={`mailto:${site.email}`}>{site.email}</a></p>
          </section>
        </div>

        {/* Right: work */}
        <div className="flex flex-col justify-center gap-6 lg:border-l lg:border-line lg:pl-12">
          <section aria-labelledby="projects">
            <h2 id="projects" className={h2}>Projects</h2>
            <ol className="divide-y divide-line">
              {projects.map((p, i) => (
                <li key={p.name} className="group grid grid-cols-[1.5rem_1fr] gap-2 py-3 first:pt-0">
                  <span className="text-sm tabular-nums text-muted">{i + 1}</span>
                  <article>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-lg font-medium tracking-tight transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">{p.name}</h3>
                      <p className="flex shrink-0 items-center gap-4 text-sm">
                        <a className="link inline-flex items-center" href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`GitHub for ${p.name}`} title={`GitHub for ${p.name}`}>
                          <Github size={16} aria-hidden="true" />
                        </a>
                        {p.live && (
                          <a className="link inline-flex items-center" href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`Live demo of ${p.name}`} title={`Live demo of ${p.name}`}>
                            <ExternalLink size={16} aria-hidden="true" />
                          </a>
                        )}
                      </p>
                    </div>
                    <p className="mt-1 text-sm text-muted">{p.description}</p>
                    <p className="mt-1 text-xs">{p.tech.join(" • ")}</p>
                  </article>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="exp" className="border-t border-line pt-5">
            <h2 id="exp" className={h2}>Experience</h2>
            {experience.map((e) => (
              <div key={e.title} className="grid grid-cols-[9rem_1fr] gap-4 text-sm">
                <span className="text-muted">{e.period}</span>
                <div>
                  <p className="font-medium">{e.title}, {e.organisation}</p>
                  <p className="text-muted">{e.points?.[0]}</p>
                </div>
              </div>
            ))}
          </section>

          <section aria-labelledby="skills" className="border-t border-line pt-5">
            <h2 id="skills" className={h2}>Skills</h2>
            <dl className="space-y-1 text-sm">
              {skills.map((s) => (
                <div key={s.category} className="grid grid-cols-[6rem_1fr] gap-4">
                  <dt className="text-muted">{s.category}</dt>
                  <dd>{s.items.join(" • ")}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
