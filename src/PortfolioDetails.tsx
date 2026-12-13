import { useRef } from "react"
import { CREDENTIALS, EDUCATION, EVENTS, EXPERIENCE, PROFILE_LINKS, PROJECTS, RESUME_URL, SKILLS } from "./portfolio-data"
import type { PortfolioEntry } from "./portfolio-data"
import { MEDIA, PHOTOS, PORTRAIT } from "./portfolio-photos"
import { usePortfolioMotion } from "./usePortfolioMotion"
import "./portfolio-details.css"

function EntryList({ entries }: { entries: PortfolioEntry[] }) {
  return <ul className="pd-list">{entries.map(item => (
    <li key={item.title}>
      <h3>{item.title}</h3>
      <p>{item.detail}</p>
      {item.timeframe && <small>{item.timeframe}</small>}
      {item.href && <a href={item.href}>{item.linkText || "View credential"}</a>}
    </li>
  ))}</ul>
}

export default function PortfolioDetails() {
  const profileRef = useRef<HTMLElement>(null)
  usePortfolioMotion(profileRef)
  return (
    <main className="pd" id="portfolio-details" ref={profileRef}>
      <div className="pd-inner">
        <section className="pd-about" aria-labelledby="portfolio-about-heading">
          <div>
            <p className="pd-kicker">About me</p>
            <h2 id="portfolio-about-heading">Thilakeswaran B</h2>
            <p>I’m a final-year Computer Science and Engineering student in Namakkal, Tamil Nadu. I build full-stack applications, AI tools, and software for business workflows. My recent work includes Framecut, a document Q&amp;A app, and a textile inventory ERP. I’m also interested in cloud computing, cybersecurity, and system design.</p>
            <div className="pd-actions">
              <a href={RESUME_URL}>View résumé</a>
              <a href="https://github.com/ThilakesB">GitHub</a>
              <a href="https://www.linkedin.com/in/thilakeswaran-b-50b431280">LinkedIn</a>
            </div>
          </div>
          <figure className="pd-photo"><img src={import.meta.env.BASE_URL + "portfolio-media/thilakeswaran.webp"} alt="Thilakeswaran B" loading="lazy" decoding="async" /></figure>
        </section>

        <div className="pd-motion-nav">
          <nav className="pd-jumps" aria-label="Portfolio sections">
            <a href="#portfolio-projects">Projects</a><a href="#portfolio-experience">Experience</a>
            <a href="#portfolio-education">Education</a><a href="#portfolio-events">Events</a>
            <a href="#portfolio-photos">Photos</a><a href="#portfolio-skills">Skills</a><a href="#portfolio-credentials">Credentials</a><a href="#portfolio-links">Profiles</a>
          </nav>
          <div className="pd-readline" aria-hidden="true"><span /></div>
        </div>

        <section id="portfolio-projects" aria-labelledby="portfolio-projects-heading">
          <p className="pd-kicker">What I’ve built</p>
          <h2 id="portfolio-projects-heading">Projects <span>{PROJECTS.length}</span></h2>
          <ul className="pd-projects">{PROJECTS.map(p => (
            <li key={p.title}>
              <p className="pd-meta">{[p.category, p.year].filter(Boolean).join(" · ")}</p>
              <h3><a href={p.href}>{p.title}</a></h3>
              <p>{p.detail}</p>
              {p.skills.length > 0 && <ul className="pd-tags" aria-label="Project tools">{p.skills.map(s => <li key={s}>{s}</li>)}</ul>}
            </li>
          ))}</ul>
        </section>

        <div className="pd-columns">
          <section id="portfolio-experience" aria-labelledby="portfolio-experience-heading"><p className="pd-kicker">Work &amp; community</p><h2 id="portfolio-experience-heading">Experience</h2><EntryList entries={EXPERIENCE} /></section>
          <section id="portfolio-education" aria-labelledby="portfolio-education-heading"><p className="pd-kicker">Academic background</p><h2 id="portfolio-education-heading">Education</h2><EntryList entries={EDUCATION} /></section>
        </div>

        <section id="portfolio-events" aria-labelledby="portfolio-events-heading">
          <p className="pd-kicker">Learning in the community</p><h2 id="portfolio-events-heading">Events &amp; hackathons</h2>
          <EntryList entries={EVENTS} />
        </section>

        <section id="portfolio-photos" aria-labelledby="portfolio-photos-heading">
          <p className="pd-kicker">A few moments</p><h2 id="portfolio-photos-heading">Photos <span>{PHOTOS.length + 1}</span></h2>
          <ul className="pd-gallery">{[PORTRAIT, ...PHOTOS].map(photo => (
            <li key={photo.id}><figure>
              <a href={MEDIA + photo.src} aria-label={`Open photo: ${photo.caption}`}><img src={MEDIA + photo.src} alt={photo.alt} loading="lazy" decoding="async" /></a>
              <figcaption>{photo.caption}</figcaption>
            </figure></li>
          ))}</ul>
        </section>

        <section id="portfolio-skills" aria-labelledby="portfolio-skills-heading">
          <p className="pd-kicker">My toolbox</p><h2 id="portfolio-skills-heading">Skills</h2>
          <div className="pd-columns">{SKILLS.map(([title, ...values]) => <div key={title}><h3>{title}</h3><ul className="pd-tags">{values.map(x => <li key={x}>{x}</li>)}</ul></div>)}</div>
        </section>
        <section id="portfolio-credentials" aria-labelledby="portfolio-credentials-heading"><p className="pd-kicker">Learning</p><h2 id="portfolio-credentials-heading">Credentials</h2><EntryList entries={CREDENTIALS} /></section>
        <section id="portfolio-links" aria-labelledby="portfolio-links-heading"><p className="pd-kicker">Find me online</p><h2 id="portfolio-links-heading">Profiles</h2><div className="pd-actions">{PROFILE_LINKS.map(x => <a href={x.href} key={x.title}>{x.title}</a>)}</div></section>
        <footer><a href="#gf-top">Back to the opening</a><small>Motion template by <a href="https://21st.dev/@kedhareswer/templates/motion-designer-scroll-portfolio-template">Kedhareswer Naidu</a>.</small></footer>
      </div>
    </main>
  )
}
