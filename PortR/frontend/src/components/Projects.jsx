import hourtrack from '../assets/img/hourtrack.png';
import ghm from '../assets/img/GHM.png';
import rodv from '../assets/img/RODV.png';
import maja from '../assets/img/Maja.png';
import guardly from '../assets/img/guardly.png';
import zyko from '../assets/img/zyko.png';

const projects = [
  {
    name: 'HourTrack',
    img: hourtrack,
    desc: 'Time-tracking app built with Django, REST APIs and PostgreSQL for logging work hours and generating productivity reports.',
    tags: [['Django', ''], ['REST API', 'orange'], ['PostgreSQL', '']],
    live: 'https://www.hourtrack.ca',
    github: 'https://github.com/rodanger/HourTrack',
  },
  {
    name: 'GHM',
    img: ghm,
    imgPosition: 'center 22%',
    desc: 'Django-based web application with a PostgreSQL backend and REST API integrations, deployed to production.',
    tags: [['Django', ''], ['REST API', 'orange'], ['PostgreSQL', '']],
    live: 'https://ghm-rodanger1.pythonanywhere.com/',
    github: 'https://github.com/rodanger/GHM-Api',
  },
  {
    name: 'GuardLy',
    img: guardly,
    imgPosition: 'center top',
    desc: 'Parental control platform: a Django REST API, a React dashboard with per-child statistics, browsing history and live screen-time limits, and a Kotlin Android agent that enforces app, website and schedule rules as Device Owner.',
    tags: [['Django', ''], ['React', ''], ['Kotlin', 'orange'], ['Android', 'purple']],
    live: '#', // TODO: poner la URL pública de GuardLy
    github: 'https://github.com/rodanger/GuardLy',
  },
  {
    name: 'Arts & Murals Portfolio',
    img: maja,
    desc: 'Portfolio and services site for Robert Maja, a Los Angeles muralist — hero carousel, services showcase, a category-filterable gallery (murals, landscapes, cubism and more), and a contact form with live feedback.',
    tags: [['HTML5/CSS3', ''], ['JavaScript', 'orange'], ['Vercel', 'purple']],
    live: 'https://www.robertmaj.com',
    github: 'https://github.com/rodanger/MAja',
  },
  {
    name: 'RODV',
    img: rodv,
    desc: 'Company site for RODV — IT Solutions & Technology, showcasing web development and IT infrastructure services with an animated dark UI.',
    tags: [['HTML5/CSS3', ''], ['JavaScript', 'orange'], ['GitHub Pages', 'purple']],
    live: 'https://rodanger.github.io/Rodv/',
    github: 'https://github.com/rodanger/Rodv.git',
  },
  {
    name: 'Zyko',
    img: zyko,
    imgPosition: 'center top',
    desc: 'Custom-products online store: filterable catalog by category, sorting and search, a "customize it" flow where customers upload their own designs, USD/CAD pricing, and Stripe Checkout with webhook-confirmed orders.',
    tags: [['Django', ''], ['React', ''], ['Stripe', 'orange'], ['TypeScript', 'purple']],
    live: '#', // TODO: poner la URL pública de Zyko
    github: '#', // TODO: poner el repo de Zyko en GitHub
  },
];

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <p className="section-label reveal">03 — Work</p>
        <h2 className="section-title reveal">Projects I've Shipped</h2>
        <p className="section-subtitle reveal">Live production applications — video platforms, e-commerce, API integrations, and more.</p>
        <div className="projects-grid">
          {projects.map(p => (
            <div className="project-card reveal" key={p.name}>
              <div className="project-thumb-placeholder">
                {p.img ? <img src={p.img} alt={p.name} className="project-thumb-img" style={p.imgPosition ? { objectPosition: p.imgPosition } : undefined} /> : p.emoji}
              </div>
              <div className="project-body">
                <h3 className="project-name">{p.name}</h3>
                <p className="project-desc">{p.desc}</p>
                <div className="project-tags">
                  {p.tags.map(([t, color]) => (
                    <span className={color ? `tag ${color}` : 'tag'} key={t}>{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  {p.live && <a href={p.live} target="_blank" className="project-link">↗ Live Site</a>}
                  <a href={p.github} target="_blank" className="project-link secondary">GitHub →</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
