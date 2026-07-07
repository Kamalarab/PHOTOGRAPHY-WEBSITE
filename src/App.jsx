import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Gallery from './components/Gallery'
import Pricing from './components/Pricing'
import './App.css'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Gallery />
        <Pricing />

        <section className="contact-section" id="contact">
          <div className="section-header">
            <h2>Get In Touch</h2>
            <p>Have a project in mind? Let's create something amazing together.</p>
          </div>
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Tell us about your project..." required></textarea>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              <svg viewBox="0 0 40 40" className="footer-logo-icon" aria-hidden="true">
                <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="20" cy="20" r="8" fill="currentColor" />
              </svg>
              <span className="footer-logo-text">LENS & LIGHT</span>
            </div>
            <p className="footer-tagline">Capturing life's most beautiful moments through the lens.</p>
          </div>
          <div className="footer-social">
            <a href="#" className="social-link" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href="#" className="social-link" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="#" className="social-link" aria-label="Twitter">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
              </svg>
            </a>
            <a href="#" className="social-link" aria-label="YouTube">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29.2 29.2 0 0 0 1 12a29.2 29.2 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29.2 29.2 0 0 0 23 12a29.2 29.2 0 0 0-.46-5.58z" />
                <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
              </svg>
            </a>
            <a href="#" className="social-link" aria-label="Pinterest">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2C6.5 2 2 6.5 2 12c0 4.2 2.6 7.8 6.3 9.3-.2-.9-.3-2.2 0-3.2.3-1 2-8.6 2-8.6s-.5-1-.5-2.5c0-2.4 1.4-4.2 3.2-4.2 1.5 0 2.2 1.1 2.2 2.5 0 1.5-.9 3.8-1.4 5.9-.4 1.8.9 3.2 2.6 3.2 3.1 0 5.5-3.3 5.5-8 0-4.2-3-7.1-7.4-7.1-5 0-8 3.8-8 7.6 0 1.5.6 3.1 1.3 4 .2.2.2.4.1.5-.1.5-.4 1.6-.5 1.8-.1.3-.3.4-.6.3-2.2-.9-3.5-3.6-3.5-5.9 0-4.8 3.5-9.2 10.1-9.2 5.3 0 9.4 3.8 9.4 8.8 0 5.2-3.3 9.5-7.9 9.5-1.5 0-3-.8-3.5-1.8 0 0-.8 3-1 3.7-.3 1.3-1.2 2.9-1.8 3.9 1.4.5 2.8.7 4.3.7 5.5 0 10-4.5 10-10S17.5 2 12 2z" />
              </svg>
            </a>
          </div>
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#gallery">Gallery</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Lens & Light Photography. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}

export default App
