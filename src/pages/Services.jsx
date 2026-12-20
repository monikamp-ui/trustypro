
function Services() {
  const services = [
    {
      number: '01',
      title: 'Web Development',
      description: 'Modern, responsive and user-friendly websites that help businesses build a strong digital presence.',
      tags: 'React JS • Java • MySQL'
    },
    {
      number: '02',
      title: 'Mobile App Development',
      description: 'Powerful and intuitive mobile applications designed to deliver smooth user experiences.',
      tags: 'Mobile Applications • App Design'
    },
    {
      number: '03',
      title: 'AI & Automation',
      description: 'Smart AI-powered solutions and automation to simplify processes and improve productivity.',
      tags: 'Python • Machine Learning • AI'
    },
    {
      number: '04',
      title: 'UI / UX Design',
      description: 'Creative and user-focused interface designs that make every digital experience simple and engaging.',
      tags: 'Figma • Wireframes • Prototyping'
    }
  ]

  return (
    <div className="services-page">

      {/* SERVICES HERO */}
      <section className="services-hero">

        <span className="page-watermark">SERVICES</span>

        <div className="page-hero-content">

          <span className="about-tag">WHAT WE DO</span>

          <h1>
            Solutions That <span>Move You Forward.</span>
          </h1>

          <p>
            We combine creativity and technology to build
            digital solutions that make a difference.
          </p>

        </div>

      </section>

      {/* SERVICES LIST */}
      <section className="services-list">

        {services.map((service) => (
          <div className="service-row" key={service.number}>

            <div className="service-number">
              {service.number}
            </div>

            <div className="service-details">
              <h2>{service.title}</h2>
              <p>{service.description}</p>
              <span className="service-tags">
                {service.tags}
              </span>
            </div>

            <div className="service-arrow">
              ↗
            </div>

          </div>
        ))}

      </section>

      {/* BOTTOM SECTION */}
      <section className="services-bottom">
        <h2>Have an idea in mind?</h2>
        <p>Let's turn your idea into something meaningful.</p>
      </section>

    </div>
  )
}

export default Services
