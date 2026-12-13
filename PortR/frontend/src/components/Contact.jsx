import { useState } from 'react';

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section id="contact">
      <div className="container">
        <p className="section-label reveal">05 — Let's Talk</p>
        <h2 className="section-title reveal">Get In Touch</h2>
        <p className="section-subtitle reveal">Open to contract roles and full-time positions in Toronto. Let's build something together.</p>
        <div className="contact-wrap">
          <form
            id="contact-form"
            className="contact-form reveal"
            onSubmit={handleSubmit}
            style={sent ? { display: 'none' } : undefined}
          >
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input id="name" type="text" name="name" placeholder="Your name" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" name="email" placeholder="your@email.com" />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input id="subject" type="text" name="subject" placeholder="What's this about?" />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" placeholder="Tell me about your project or role..."></textarea>
            </div>
            <button type="submit" id="submit-btn">Send Message →</button>
          </form>
          <div
            className="form-success"
            id="form-success"
            style={sent ? { display: 'block' } : undefined}
          >
            ✓ Message sent! I'll get back to you within 24 hours.
          </div>
        </div>
      </div>
    </section>
  );
}
