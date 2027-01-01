import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Projects from "@/components/Projects";
import PageReveal from "@/components/PageReveal";
import { site } from "@/data/site";
import { skills } from "@/data/skills";
import { experience, education } from "@/data/experience";

const h2 = "mb-3 text-sm font-medium text-muted";

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      <PageReveal delay={0} duration={0.46} direction="top">
        <Nav />
      </PageReveal>
      <main id="main" className="mx-auto grid w-full max-w-6xl flex-1 content-center gap-10 px-6 py-8 lg:grid-cols-[5fr_6fr] lg:gap-16">
        {/* Left: introduction */}
        <PageReveal className="flex flex-col justify-center" delay={0.05} duration={0.52} direction="left">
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
            <p className="mt-2"><a data-magnetic className="link" href={`mailto:${site.email}`}>{site.email}</a></p>
          </section>
        </PageReveal>

        {/* Right: work */}
        <PageReveal className="flex flex-col justify-center gap-6 lg:border-l lg:border-line lg:pl-12" delay={0.05} duration={0.52} direction="right">
          <Projects />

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

          <section aria-labelledby="skills" className="select-none border-t border-line pt-5">
            <div className="mb-3 flex items-center justify-between gap-4">
              <h2 id="skills" className={h2}>Skills</h2>
              <h2 id="skills" className={h2}>Currently exploring: NestJS</h2>
            </div>
            <dl className="space-y-1 text-sm">
              {skills.map((s) => (
                <div key={s.category} className="grid grid-cols-[6rem_1fr] gap-4">
                  <dt className="text-muted">{s.category}</dt>
                  <dd>
                    {s.items.map((skill, index) => {
                      const proficiency = s.proficiency?.[skill];
                      return (
                        <span key={skill}>
                          {index > 0 && <span aria-hidden="true"> • </span>}
                          {proficiency === undefined ? (
                            skill
                          ) : (
                            <span
                              tabIndex={0}
                              aria-label={`${skill}, ${proficiency}% proficiency`}
                              className="group relative inline-block rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                            >
                              {skill}
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 flex -translate-x-1/2 flex-col items-center gap-1 rounded bg-[#1c1c1c] px-2 py-2 text-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                              >
                                <span className="whitespace-nowrap text-[10px] leading-none pb-1">
                                  Proficiency
                                </span>
                                <span
                                  className="h-12 w-12 rounded-full p-1"
                                  style={{
                                    background: `conic-gradient(#fff ${proficiency}%, rgba(255, 255, 255, 0.25) 0)`,
                                  }}
                                >
                                  <span className="flex h-full w-full items-center justify-center rounded-full bg-[#1c1c1c] text-xs font-medium text-white">
                                    {proficiency}%
                                  </span>
                                </span>
                              </span>
                            </span>
                          )}
                        </span>
                      );
                    })}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </PageReveal>
      </main>
      <PageReveal delay={0.16} duration={0.46} direction="bottom">
        <Footer />
      </PageReveal>
    </div>
  );
}
