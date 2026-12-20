
function Technologies() {
  const categories = [
    {
      number: '01',
      title: 'Frontend Development',
      description: 'Building responsive and interactive user interfaces.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'React JS']
    },
    {
      number: '02',
      title: 'Backend Development',
      description: 'Developing application logic and server-side solutions.',
      technologies: ['Java', 'Spring Boot', 'REST API']
    },
    {
      number: '03',
      title: 'Database Management',
      description: 'Organizing and managing application data efficiently.',
      technologies: ['MySQL', 'MongoDB']
    },
    {
      number: '04',
      title: 'Cloud & DevOps',
      description: 'Cloud infrastructure and development collaboration tools.',
      technologies: ['AWS', 'Git', 'GitHub']
    },
    {
      number: '05',
      title: 'Artificial Intelligence',
      description: 'Creating intelligent and data-driven solutions.',
      technologies: ['Python', 'Machine Learning', 'Deep Learning']
    },
    {
      number: '06',
      title: 'Design & Prototyping',
      description: 'Creating attractive and user-friendly digital experiences.',
      technologies: ['Figma', 'UI/UX Design']
    }
  ]

  const logos = {
    HTML5: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
    CSS3: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
    JavaScript: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    'React JS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    Java: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
    'Spring Boot': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg',
    'REST API': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg',
    MySQL: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
    MongoDB: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
    AWS: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg',
    Git: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
    GitHub: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
    Python: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    'Machine Learning': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg',
    'Deep Learning': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg',
    Figma: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
    'UI/UX Design': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg'
  }

  return (
    <div className="tech-page">

      {/* TECHNOLOGY HERO */}
      <section className="tech-hero">

        <span className="page-watermark">TECHNOLOGY</span>

        <div className="page-hero-content">

          <span className="about-tag">OUR TECHNOLOGY STACK</span>

          <h1>
            Technology That <span>Drives Innovation.</span>
          </h1>

          <p>
            We use modern tools and technologies to create
            reliable, scalable and innovative digital solutions.
          </p>

        </div>

      </section>

      {/* TECHNOLOGY CATEGORIES */}
      <section className="tech-categories">

        {categories.map((category) => (
          <div className="tech-category" key={category.number}>

            <div className="tech-category-heading">
              <span>{category.number}</span>

              <div>
                <h2>{category.title}</h2>
                <p>{category.description}</p>
              </div>
            </div>

            <div className="tech-items">

              {category.technologies.map((technology) => (
                <div className="tech-item" key={technology}>

                  <img
                    src={logos[technology]}
                    alt={technology}
                    loading="lazy"
                  />

                  <span>{technology}</span>

                </div>
              ))}

            </div>

          </div>
        ))}

      </section>

    </div>
  )
}

export default Technologies
