export default function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <span className="footer-copy">© 2026 Rodanger Martinez Rosario · Toronto, ON</span>
        <div className="footer-links">
          <a href="https://github.com/rodanger" target="_blank">GitHub</a>
          <a href="mailto:rodanger@email.com">Email</a>
          <a href="#">LinkedIn</a>
          <a href={`${import.meta.env.BASE_URL}resume.pdf`} target="_blank" rel="noopener noreferrer">Resume</a>
        </div>
      </div>
    </footer>
  );
}
