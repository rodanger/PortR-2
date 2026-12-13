import { useEffect, useState } from 'react';

const titles = [
  'Full Stack & Automation Developer',
  'Python & Django Engineer',
  'React & TypeScript Developer',
  'Cloud & DevOps Enthusiast',
];

function useTypewriter() {
  const [text, setText] = useState('');

  useEffect(() => {
    let ti = 0, ci = 0, deleting = false;
    let timer;

    function type() {
      const current = titles[ti];
      setText(current.slice(0, ci));
      if (!deleting) {
        ci++;
        if (ci > current.length) { deleting = true; timer = setTimeout(type, 1600); return; }
      } else {
        ci--;
        if (ci < 0) { deleting = false; ci = 0; ti = (ti + 1) % titles.length; }
      }
      timer = setTimeout(type, deleting ? 45 : 70);
    }
    type();

    return () => clearTimeout(timer);
  }, []);

  return text;
}

export default function Hero() {
  const typed = useTypewriter();

  return (
    <section id="hero">
      <div className="hero-glow"></div>
      <div className="container">
        <div className="hero-content">
          <p className="hero-label">Available for contract &amp; full-time · Toronto, ON</p>
          <h1 className="hero-name">
            Rodanger
            <span className="accent-line">M. Rosario</span>
          </h1>
          <p className="hero-title">
            <span id="typed-text">{typed}</span><span className="cursor"></span>
          </p>
          <p className="hero-desc">
            I build <strong>backend systems</strong>, <strong>workflow automations</strong>, and <strong>React frontends</strong> that scale.
            Specializing in Python/Django, cloud infrastructure (AWS/GCP), and connecting business systems
            through APIs and automation pipelines.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-outline">Get In Touch</a>
            <a href={`${import.meta.env.BASE_URL}resume.pdf`} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Download CV</a>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-num">3+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">10+</div>
              <div className="stat-label">Projects Shipped</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">5+</div>
              <div className="stat-label">Live Deployments</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">AWS</div>
              <div className="stat-label">Cloud Infra</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
