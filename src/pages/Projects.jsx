
function Projects() {
  const projects = [
    {
      number: '01',
      title: 'GreenWorld',
      category: 'PLANT NURSERY MANAGEMENT',
      description: 'A digital platform designed to simplify plant nursery management, product browsing and online shopping.',
      technologies: ['React JS', 'Java', 'MySQL'],
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900'
    },
    {
      number: '02',
      title: 'Expense Tracker',
      category: 'PERSONAL FINANCE',
      description: 'A simple and user-friendly application to track daily expenses, monitor spending and manage budgets.',
      technologies: ['React JS', 'JavaScript', 'CSS'],
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900'
    },
    {
      number: '03',
      title: 'AI & ML Projects',
      category: 'ARTIFICIAL INTELLIGENCE',
      description: 'Intelligent solutions developed using machine learning and deep learning techniques.',
      technologies: ['Python', 'Machine Learning', 'Deep Learning'],
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900'
    }
  ]

  return (
    <div className="projects-page">

      {/* PROJECTS HERO */}
      <section className="projects-hero">

        <span className="page-watermark">PROJECTS</span>

        <div className="page-hero-content">

          <span className="about-tag">OUR PORTFOLIO</span>

          <h1>
            Turning Ideas Into <span>Impact.</span>
          </h1>

          <p>
            A showcase of ideas, creativity and technology
            transformed into meaningful digital experiences.
          </p>

        </div>

      </section>

      {/* PROJECT PORTFOLIO */}
      <section className="portfolio-list">

        {projects.map((project) => (
          <article className="portfolio-item" key={project.number}>

            <div className="portfolio-image">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
              />
              <span>{project.number}</span>
            </div>

            <div className="portfolio-content">

              <span className="portfolio-category">
                {project.category}
              </span>

              <h2>{project.title}</h2>

              <p>{project.description}</p>

              <div className="portfolio-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="portfolio-label">
                <span>PROJECT SHOWCASE</span>
                <span className="portfolio-arrow">↗</span>
              </div>

            </div>

          </article>
        ))}

      </section>

    </div>
  )
}

export default Projects
