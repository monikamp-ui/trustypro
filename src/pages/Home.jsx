
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="home">
      <section className="hero">

        {/* LEFT CONTENT */}

        <div className="hero-content">

          <div className="hero-kicker">
            <span className="kicker-dot"></span>
            YOUR DIGITAL PARTNER
          </div>

          <div className="hero-heading-wrap">
            <span className="hero-watermark">INNOVATE</span>

            <h1 className="hero-title">
              We Create.
              <span>We Innovate.</span>
              We Deliver.
            </h1>
          </div>

          <p className="hero-description">
            Turning bold ideas into powerful digital
            experiences. We build innovative web,
            mobile and AI solutions that help businesses
            move forward.
          </p>

          <div className="hero-service-tags">
            <span>Web Development</span>
            <span>AI Solutions</span>
            <span>Mobile Apps</span>
            <span>UI / UX Design</span>
          </div>

          <div className="hero-buttons">
            <Link to="/services" className="primary-btn">
              Explore Our Services ↗
            </Link>

            <Link to="/projects" className="secondary-btn">
              View Our Work
            </Link>
          </div>

          <div className="hero-stats">

            <div className="hero-stat">
              <h3>04+</h3>
              <p>Core Services</p>
            </div>

            <div className="hero-stat">
              <h3>100%</h3>
              <p>Commitment</p>
            </div>

            <div className="hero-stat">
              <h3>∞</h3>
              <p>Possibilities</p>
            </div>

          </div>

        </div>

        {/* RIGHT INNOVATION VISUAL */}

        <div className="hero-visual innovation-visual">

          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          {/* CENTER SPHERE */}

          <div className="innovation-sphere">
            <div className="sphere-shine"></div>

            <div className="sphere-core">
  <span className="sphere-infinity">∞</span>
  <small>INFINITE INNOVATION</small>
</div>
          </div>

          {/* FLOATING TECH CARDS */}

          <div className="tech-float float-ai">
            <div className="float-icon">✦</div>

            <div>
              <strong>AI & Automation</strong>
              <small>Intelligent Solutions</small>
            </div>

            <span className="float-status"></span>
          </div>

          <div className="tech-float float-web">
            <div className="float-icon">⌘</div>

            <div>
              <strong>Web Development</strong>
              <small>Modern Experiences</small>
            </div>
          </div>

          <div className="tech-float float-mobile">
            <div className="float-icon">▣</div>

            <div>
              <strong>Mobile Apps</strong>
              <small>Built for Everyone</small>
            </div>
          </div>

          <div className="tech-float float-design">
            <div className="float-icon">◈</div>

            <div>
              <strong>UI / UX Design</strong>
              <small>Creative Interfaces</small>
            </div>
          </div>

          <div className="sphere-caption">
            <span></span>
            CREATIVITY MEETS TECHNOLOGY
          </div>

        </div>

      </section>
    </div>
  )
}

export default Home
