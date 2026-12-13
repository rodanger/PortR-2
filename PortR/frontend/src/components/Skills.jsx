const skills = [
  { icon: '🐍', title: 'Backend Development', color: '', tags: ['Python', 'Django', 'DRF', 'FastAPI', 'Node.js', 'PostgreSQL'] },
  { icon: '⚛️', title: 'Frontend Development', color: '', tags: ['React.js', 'TypeScript', 'JavaScript', 'HTML5/CSS3', 'Tailwind', 'Elementor', 'WordPress'] },
  { icon: '☁️', title: 'Cloud & DevOps', color: 'orange', tags: ['AWS EC2', 'GCP', 'Docker', 'CI/CD', 'Linux', 'Git'] },
  { icon: '🔄', title: 'Automation & Integrations', color: 'purple', tags: ['n8n', 'REST APIs', 'Webhooks', 'GA4 / GTM', 'Airtable', 'Zapier'] },
  { icon: '📡', title: 'Networking & Protocols', color: '', tags: ['TCP/IP', 'OSI Model', 'WebSockets', 'WebRTC / Agora', 'REST'] },
  { icon: '🚀', title: 'Web Performance', color: 'orange', tags: ['Core Web Vitals', 'Lighthouse', 'Image Optim.', 'Caching', 'Technical SEO'] },
];

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <p className="section-label reveal">02 — Expertise</p>
        <h2 className="section-title reveal">What I Work With</h2>
        <p className="section-subtitle reveal">Technologies I use to build production-grade systems — from API design to cloud deployment.</p>
        <div className="skills-grid">
          {skills.map(s => (
            <div className="skill-card reveal" key={s.title}>
              <div className="skill-icon">{s.icon}</div>
              <h4>{s.title}</h4>
              <div className="skill-tags">
                {s.tags.map(t => (
                  <span className={s.color ? `tag ${s.color}` : 'tag'} key={t}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
