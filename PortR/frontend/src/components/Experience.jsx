const experience = [
  {
    role: 'Full Stack Developer',
    company: 'Freelance / Self-employed',
    period: '2022 — Present · Toronto, ON',
    items: [
      'Built and deployed 6+ production Django applications on AWS EC2 and PythonAnywhere',
      'Integrated third-party APIs (Agora, CoinGecko, payment gateways) into client projects',
      'Designed PostgreSQL schemas and Django ORM models for scalable data handling',
      'Managed end-to-end delivery: scoping, development, testing, deployment, documentation',
    ],
  },
  {
    role: 'Backend & Automation Focus',
    company: 'Independent Projects',
    period: '2021 — Present',
    items: [
      'Built REST APIs with Django REST Framework consumed by React frontends',
      'Implemented WebSocket real-time features using Django Channels',
      'Containerized apps with Docker for consistent dev/prod environments',
      'Automated workflows using n8n and API webhooks between business platforms',
    ],
  },
  {
    role: 'WordPress & Web Performance',
    company: 'Client Work',
    period: '2022 — Present',
    items: [
      'Built and optimized WordPress sites with Elementor for clients in various industries',
      'Improved Lighthouse scores via plugin cleanup, caching, and asset optimization',
      'Created reusable Elementor templates for content consistency and faster shipping',
      'Set up GA4 event tracking and GTM tag management for marketing analytics',
    ],
  },
  {
    role: 'Self-Directed Education',
    company: 'Python · Django · React · Cloud',
    period: '2020 — Present',
    items: [
      'Deep study of networking fundamentals: TCP/IP, OSI model, WebSocket protocols',
      'AWS cloud architecture: EC2, IAM, S3, security groups, deployment pipelines',
      'React ecosystem: hooks, context, TypeScript generics, component architecture',
      'Advanced Python: async patterns, OOP, design patterns, testing',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <p className="section-label reveal">04 — Background</p>
        <h2 className="section-title reveal">Experience &amp; Education</h2>
        <div className="exp-grid">
          {experience.map(e => (
            <div className="exp-card reveal" key={e.role}>
              <div className="exp-role">{e.role}</div>
              <div className="exp-company">{e.company}</div>
              <div className="exp-period">{e.period}</div>
              <div className="exp-list">
                {e.items.map(item => (
                  <div className="exp-item" key={item}>{item}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
