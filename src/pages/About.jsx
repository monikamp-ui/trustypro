
import { Link } from 'react-router-dom'

function About() {
  const values = [
    {
      number: '01',
      title: 'Our Mission',
      description:
        'To deliver reliable and innovative technology solutions that help businesses grow and achieve their goals.'
    },
    {
      number: '02',
      title: 'Our Vision',
      description:
        'To become a trusted technology partner by creating meaningful digital experiences through innovation.'
    },
    {
      number: '03',
      title: 'Our Values',
      description:
        'Trust, creativity, quality and continuous learning guide everything we build.'
    }
  ]

  return (
    <div className="about-page">

      {/* HERO SECTION */}
      <section className="about-hero">

        <span className="about-watermark">TRUST</span>

        <div className="about-hero-content">
          <span className="about-tag">WHO WE ARE</span>

          <h1>
            Building Trust Through
            <span> Technology.</span>
          </h1>

          <p>
            At TrustyPro, we transform ideas into meaningful
            digital solutions. We combine creativity,
            technology and innovation to create experiences
            that make a difference.
          </p>
        </div>

      </section>

      {/* ABOUT INTRO */}
      <section className="about-intro">

        <div className="about-intro-left">
          <span>ABOUT TRUSTYPRO</span>
          <h2>
            Technology with a
            <span> Purpose.</span>
          </h2>
        </div>

        <div className="about-intro-right">
          <p>
            We believe technology should make life simpler
            and businesses stronger. Our focus is on
            developing user-friendly, reliable and
            future-ready digital solutions.
          </p>

          <p>
            From web development to intelligent solutions,
            we aim to turn every idea into an opportunity
            for growth.
          </p>
        </div>

      </section>

      {/* MISSION, VISION & VALUES */}
      <section className="about-values">

        <div className="about-values-heading">
          <span>WHAT DEFINES US</span>
          <h2>
            Our Purpose & <span>Principles.</span>
          </h2>
        </div>

        <div className="about-content">
          {values.map((value) => (
            <div className="about-card" key={value.number}>
              <span>{value.number}</span>
              <h2>{value.title}</h2>
              <p>{value.description}</p>
            </div>
          ))}
        </div>

      </section>

      {/* BOTTOM CTA */}
      <section className="about-cta">

        <span>HAVE AN IDEA?</span>

        <h2>
          Let's Build Something
          <span> Great Together.</span>
        </h2>

        <p>
          Have a vision in mind? Let's turn your ideas into
          meaningful digital experiences.
        </p>

        <Link to="/contact" className="about-cta-btn">
          Let's Talk <span>↗</span>
        </Link>

      </section>

    </div>
  )
}

export default About
