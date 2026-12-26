import Link from "next/link";
import {
  site,
  heroMetrics,
  flagship,
  caseStudies,
  experience,
  projects,
  skillGroups,
  certifications,
  education,
  languages,
  leadership,
  refereesNote,
  cvDownloads,
} from "@/lib/data";
import { getAllInsights } from "@/lib/insights";

export default function Home() {
  const insights = getAllInsights().slice(0, 3);

  return (
    <>
      {/* Hero / About */}
      <section className="hero">
        <div className="container">
          <p className="section-kicker">Portfolio · {site.location}</p>
          <h1>{site.name}</h1>
          <p className="headline">{site.headline}</p>
          <p className="summary">{site.summary}</p>
          <span className="notice">{site.notice}</span>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#flagship">
              See the flagship work
            </a>
            <a className="btn" href="#contact">
              Download a CV
            </a>
            <a className="btn" href={site.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="btn" href={site.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
          <div className="metrics">
            {heroMetrics.map((m) => (
              <div className="metric" key={m.label}>
                <span className="value">{m.value}</span>
                <span className="label">{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship */}
      <section className="section" id="flagship">
        <div className="container">
          <p className="section-kicker">01 · Flagship work</p>
          <h2>{flagship.title}</h2>
          <p className="section-intro">{flagship.intro}</p>
          <ul className="checklist">
            {flagship.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <div className="chips">
            {flagship.stack.map((s) => (
              <span className="chip" key={s}>
                {s}
              </span>
            ))}
          </div>
          <p style={{ marginTop: "1rem" }}>
            <a href={flagship.liveUrl} target="_blank" rel="noreferrer">
              Live system: job-card-register.onrender.com ↗
            </a>
          </p>
          <div className="deepdive">
            {flagship.deepDive.map((d, i) => (
              <div className="card" key={d.title}>
                <span className="tag">{`0${i + 1}`}</span>
                <h3>{d.title}</h3>
                <p>{d.body}</p>
              </div>
            ))}
          </div>
          <h3 style={{ marginTop: "2.5rem", marginBottom: "0.5rem" }}>Honest gaps — what I&apos;d improve next</h3>
          <p className="section-intro" style={{ marginBottom: "0.5rem" }}>
            Senior engineers name their system&apos;s weak spots before an interviewer finds them. Mine, in order:
          </p>
          <ul className="checklist">
            {flagship.honestGaps.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Case studies */}
      <section className="section" id="case-studies">
        <div className="container">
          <p className="section-kicker">02 · Case studies</p>
          <h2>Decisions, not just code</h2>
          <p className="section-intro">
            Senior work is mostly trade-offs made under real constraints. Three production stories, told the same
            honest way: the problem, the architecture, the decisions, how the data was protected, what measurably
            changed — and what I learned.
          </p>
          {caseStudies.map((cs) => (
            <article className="case-study" key={cs.id}>
              <span className="tag" style={{ color: "var(--accent)", fontWeight: 700, fontSize: "0.82rem", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                {cs.tag}
              </span>
              <h3 style={{ fontSize: "1.5rem", margin: "0.4rem 0 0.6rem", letterSpacing: "-0.01em" }}>{cs.title}</h3>
              <p>{cs.intro}</p>
              <div className="metrics">
                {cs.metrics.map((m) => (
                  <div className="metric" key={m.label}>
                    <span className="value">{m.value}</span>
                    <span className="label">{m.label}</span>
                  </div>
                ))}
              </div>
              <h4>Problem</h4>
              <p>{cs.problem}</p>
              <h4>Architecture</h4>
              <p>{cs.architecture}</p>
              <h4>Key decisions</h4>
              <ul className="checklist">
                {cs.decisions.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <h4>Security &amp; data integrity</h4>
              <p>{cs.security}</p>
              <h4>Results</h4>
              <p>{cs.results}</p>
              <h4>Lessons</h4>
              <ul className="checklist">
                {cs.lessons.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <div className="chips">
                {cs.stack.map((s) => (
                  <span className="chip" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="section" id="projects">
        <div className="container">
          <p className="section-kicker">03 · Selected projects</p>
          <h2>Projects</h2>
          <p className="section-intro">
            Independent and client work shipped alongside employment — payments, savings groups, real-time
            collaboration and analytics.
          </p>
          <div className="grid grid-3">
            {projects.map((p) => (
              <div className="card" key={p.name}>
                <span className="tag">{p.category}</span>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <div className="chips">
                  {p.stack.map((s) => (
                    <span className="chip" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
                {p.url ? (
                  <p style={{ marginTop: "0.8rem" }}>
                    <a href={p.url} target="_blank" rel="noreferrer">
                      Visit ↗
                    </a>
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="section" id="experience">
        <div className="container">
          <p className="section-kicker">04 · Experience</p>
          <h2>Experience</h2>
          <p className="section-intro">
            Five years, three employers and an independent stretch — each step closer to owning systems end to end.
          </p>
          <div className="timeline">
            {experience.map((e) => (
              <div className="timeline-item" key={`${e.org}-${e.period}`}>
                <span className="period">{e.period}</span>
                <div>
                  <h3>{e.role}</h3>
                  <p className="org">{e.org}</p>
                  <ul>
                    {e.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <h3 style={{ marginTop: "3rem", marginBottom: "1rem", fontSize: "1.35rem" }}>Leadership in practice</h3>
          <p className="section-intro">
            No inflated titles — leadership shown the way it actually happened: owning outcomes, raising the bar in
            review, and teaching in public.
          </p>
          <div className="grid grid-3">
            {leadership.map((l) => (
              <div className="card" key={l.title}>
                <h3>{l.title}</h3>
                <p>{l.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="section" id="skills">
        <div className="container">
          <p className="section-kicker">05 · Skills</p>
          <h2>Skills</h2>
          <p className="section-intro">
            Full-stack depth with an operations edge — I can build the system, run it, control its documents, and
            report on it. Core stack pinned first: Java, Spring Boot, React.
          </p>
          <div className="grid grid-2">
            {skillGroups.map((g) => (
              <div className="card" key={g.title}>
                <h3>{g.title}</h3>
                <p>{g.blurb}</p>
                <div className="chips">
                  {g.skills.map((s) => (
                    <span className={`chip${g.pinned?.includes(s) ? " pinned" : ""}`} key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="section" id="credentials">
        <div className="container">
          <p className="section-kicker">06 · Education &amp; credentials</p>
          <h2>Certifications</h2>
          <div className="grid grid-2" style={{ marginBottom: "3rem" }}>
            {certifications.map((c) => (
              <div className="card credential" key={c.name}>
                <h3>{c.name}</h3>
                <p className="meta">
                  {c.issuer} · {c.date}
                </p>
                <p>{c.detail}</p>
                {c.credentialId ? (
                  <p className="verify">
                    Credential ID: <strong>{c.credentialId}</strong>
                    {c.verifyUrl ? (
                      <>
                        {" · "}
                        <a href={c.verifyUrl} target="_blank" rel="noreferrer">
                          Verify on Coursera ↗
                        </a>
                      </>
                    ) : null}
                  </p>
                ) : null}
                {c.skills ? (
                  <div className="chips">
                    {c.skills.map((s) => (
                      <span className="chip" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>

          <h2>Education</h2>
          <div className="grid grid-3" style={{ marginBottom: "3rem" }}>
            {education.map((e) => (
              <div className="card" key={e.title}>
                <span className="tag">{e.period}</span>
                <h3>{e.title}</h3>
                <p>
                  <strong style={{ color: "var(--text)" }}>{e.org}</strong>
                  <br />
                  {e.detail}
                </p>
              </div>
            ))}
          </div>

          <h2>Languages</h2>
          <div className="grid grid-2">
            {languages.map((l) => (
              <div className="card" key={l.name}>
                <h3>{l.name}</h3>
                <p>{l.level}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insights preview */}
      <section className="section" id="insights">
        <div className="container">
          <p className="section-kicker">07 · Insights</p>
          <h2>Thinking like a senior, in public</h2>
          <p className="section-intro">
            Every day I publish a tricky senior-level question and a code snippet on LinkedIn under CipherCompile,
            then post the worked answer two days later. Latest posts:
          </p>
          <div className="grid grid-3">
            {insights.map((post) => (
              <div className="card insight-card" key={post.slug}>
                <span className="tag">
                  {post.series} · {post.topic}
                </span>
                <h3>
                  <Link href={`/insights/${post.slug}`}>{post.title}</Link>
                </h3>
                <p>{post.excerpt}</p>
                <p className="date" style={{ marginTop: "0.6rem" }}>
                  {post.date}
                </p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: "1.5rem" }}>
            <Link href="/insights">All insights →</Link>
          </p>
        </div>
      </section>

      {/* References */}
      <section className="section" id="references">
        <div className="container">
          <p className="section-kicker">08 · Recommendations &amp; references</p>
          <h2>Verify me properly</h2>
          <p className="section-intro">{refereesNote}</p>
        </div>
      </section>

      {/* Contact */}
      <section className="section" id="contact">
        <div className="container">
          <p className="section-kicker">09 · Contact</p>
          <h2>Get in touch</h2>
          <p className="section-intro">
            {site.location} · {site.nationality} national · {site.notice}. The fastest routes are email and
            LinkedIn; CVs are below in five tailored variants.
          </p>
          <div className="contact-grid" style={{ marginBottom: "2.5rem" }}>
            <div className="card">
              <span className="tag">Email</span>
              <h3>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </h3>
              <p>Phone / WhatsApp: {site.phone}</p>
            </div>
            <div className="card">
              <span className="tag">LinkedIn</span>
              <h3>
                <a href={site.linkedin} target="_blank" rel="noreferrer">
                  linkedin.com/in/yabs-mullo ↗
                </a>
              </h3>
              <p>Daily CipherCompile series: senior question at 7am, snippet at 5pm, worked answers two days later.</p>
            </div>
            <div className="card">
              <span className="tag">GitHub</span>
              <h3>
                <a href={site.github} target="_blank" rel="noreferrer">
                  github.com/buya25 ↗
                </a>
              </h3>
              <p>Flagship work, open-source snippets and experiments.</p>
            </div>
          </div>
          <h3 style={{ marginBottom: "1rem", fontSize: "1.25rem" }}>Download a CV</h3>
          <div className="grid grid-3">
            {cvDownloads.map((cv) => (
              <div className="card" key={cv.file}>
                <h3>{cv.label}</h3>
                <p>{cv.note}</p>
                <p style={{ marginTop: "0.7rem" }}>
                  <a href={cv.file} download>
                    Download (Markdown) ↓
                  </a>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
