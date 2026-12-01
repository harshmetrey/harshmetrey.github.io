import { lazy, Suspense } from 'react';
import { CopyCommand } from './components/CopyCommand';
import { NpmDownloads } from './components/NpmDownloads';
import { VisitorCounter } from './components/VisitorCounter';
import { credentials, experience, packages, profile, projects, services, skills } from './data/site';

// The demo pulls in the carousel package; load it after first paint so the page stays fast.
const CarouselDemo = lazy(() => import('./components/CarouselDemo').then((m) => ({ default: m.CarouselDemo })));

const codeStandardFiles = [
  ['.eslintrc.js', 'preset chosen from your package.json'],
  ['.prettierrc.js', 'shared formatting rules'],
  ['.vscode/settings.json', 'format and auto-fix on save'],
  ['.husky/pre-commit', 'lint-staged on every commit'],
];

export default function App() {
  const primaryContact = profile.linkedin || (profile.email ? `mailto:${profile.email}` : profile.github);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="nav">
        <a href="#top" className="nav-name">{profile.name}</a>
        <nav aria-label="Sections">
          <a href="#open-source">Open source</a>
          <a href="#experience">Experience</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <p className="hero-who">
            {profile.name}, {profile.role.toLowerCase()} in {profile.location}
          </p>
          <h1>{profile.headline}</h1>
          <p className="hero-intro">{profile.intro}</p>
          <p className="status">
            <span className="status-dot" aria-hidden="true" />
            {profile.availability}
          </p>
          <div className="actions">
            <a className="btn btn-primary" href={primaryContact} target="_blank" rel="noopener noreferrer">Get in touch</a>
            <a className="btn" href="#open-source">See my packages</a>
          </div>
        </section>

        <section id="open-source" className="section">
          <h2>Open source</h2>
          <p className="section-lead">
            Both packages are published on npm, with public source, tests and automated releases.
          </p>

          {packages.map((pkg) => (
            <article key={pkg.name} className="pkg">
              <div className="pkg-text">
                <h3 className="pkg-name">{pkg.name}</h3>
                <p className="pkg-tagline">{pkg.tagline}</p>
                <NpmDownloads pkg={pkg.name} />
                <p>{pkg.description}</p>
                <ul className="pkg-points">
                  {pkg.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <CopyCommand command={pkg.install} />
                <p className="stack">{pkg.stack.join(', ')}</p>
                <p className="links">
                  <a href={pkg.npm}>View on npm</a>
                  <a href={pkg.repo}>Read the source</a>
                </p>
              </div>
              <div className="pkg-show">
                {pkg.demo === 'carousel' ? (
                  <Suspense fallback={<div className="demo demo-loading">Loading live demo…</div>}>
                    <CarouselDemo />
                  </Suspense>
                ) : (
                  <figure className="files">
                    <figcaption>What <code>init</code> sets up in your repo</figcaption>
                    <ul>
                      {codeStandardFiles.map(([file, note]) => (
                        <li key={file}><code>{file}</code><span>{note}</span></li>
                      ))}
                    </ul>
                  </figure>
                )}
              </div>
            </article>
          ))}

          {projects.map((p) => (
            <article key={p.name} className="project">
              <div className="project-head">
                <h3>{p.name}</h3>
                {p.badge ? <span className="pkg-stat">{p.badge}</span> : null}
              </div>
              {p.tagline ? <p className="pkg-tagline">{p.tagline}</p> : null}
              <p>{p.summary}</p>
              {p.points?.length ? (
                <ul className="pkg-points">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              ) : null}
              {p.screenshots?.length ? (
                <div className="shots">
                  {p.screenshots
                    .filter((sh) => sh.kind === 'desktop')
                    .map((sh) => (
                      <img key={sh.src} className="shot-desktop" src={import.meta.env.BASE_URL + sh.src} alt={sh.alt} loading="lazy" width={800} height={500} />
                    ))}
                  <div className="shot-phones" role="list" aria-label={`${p.name} on iPhone`}>
                    {p.screenshots
                      .filter((sh) => sh.kind === 'phone')
                      .map((sh) => (
                        <img key={sh.src} role="listitem" className="shot-phone" src={import.meta.env.BASE_URL + sh.src} alt={sh.alt} loading="lazy" width={460} height={1000} />
                      ))}
                  </div>
                  <p className="demo-caption">Fictional sample data, as it appears in the app's "Explore with sample data" mode.</p>
                </div>
              ) : null}
              <p className="stack">{p.stack.join(', ')}</p>
              {p.link ? <a href={p.link.href}>{p.link.label}</a> : p.status ? <p className="muted">{p.status}</p> : null}
            </article>
          ))}
        </section>

        <section id="experience" className="section">
          <h2>Experience</h2>
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.role}>
                <h3>{e.role}</h3>
                <p className="org">{e.org}</p>
                <p>{e.detail}</p>
              </li>
            ))}
          </ol>
          <p className="note">Client work is under NDA, so it isn't shown here. Happy to talk through architecture and outcomes in an interview.</p>
          <div className="two-col">
            <div>
              <h3 className="small-h">Tools I use every day</h3>
              <p>{skills.join(', ')}</p>
            </div>
            <div>
              <h3 className="small-h">Education and certificates</h3>
              <ul className="plain">{credentials.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          </div>
        </section>

        <section id="services" className="section">
          <h2>Work with me</h2>
          <p className="section-lead">I take on a small number of freelance projects alongside my full-time role.</p>
          <div className="services">
            {services.map((s) => (
              <div key={s.title} className="service">
                <h3>{s.title}</h3>
                <p>{s.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <h2>Have a project or a role in mind?</h2>
          <p className="section-lead">Tell me what you're building and when you need it. I reply within two working days.</p>
          <div className="actions">
            {profile.email ? <a className="btn btn-primary" href={`mailto:${profile.email}`}>Email me</a> : null}
            {profile.linkedin ? <a className="btn" href={profile.linkedin}>Message me on LinkedIn</a> : null}
            <a className="btn" href={profile.github}>Follow me on GitHub</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Built with React, TypeScript and Vite. Hosted on GitHub Pages.</p>
        <VisitorCounter />
        <a href={`${profile.github}/harshmetrey.github.io`}>View this site's source</a>
      </footer>
    </>
  );
}
