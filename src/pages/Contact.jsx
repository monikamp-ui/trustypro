
function Contact() {
  return (
    <div className="contact-page">

      <section className="contact-hero">
        <span className="about-tag">LET'S CONNECT</span>
        <h1>Let's Build Something <span>Great.</span></h1>
        <p>
          Have an idea or project in mind? We'd love to hear from you.
          Let's turn your vision into reality.
        </p>
      </section>

      <section className="contact-container">

        <div className="contact-info">
          <h2>Get In Touch</h2>
          <p>
            Have questions or need a technology solution?
            Connect with our team.
          </p>

          <div className="contact-detail">
            <span>✉</span>
            <div>
              <h4>Email</h4>
              <p>hello@trustypro.com</p>
            </div>
          </div>

          <div className="contact-detail">
            <span>⌖</span>
            <div>
              <h4>Our Services</h4>
              <p>Web, Mobile, AI & UI/UX Solutions</p>
            </div>
          </div>

          <div className="contact-detail">
            <span>◷</span>
            <div>
              <h4>Availability</h4>
              <p>Monday – Saturday</p>
            </div>
          </div>
        </div>

        <form className="contact-form">
          <h2>Send Us a Message</h2>

          <div className="form-row">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Email Address" required />
          </div>

          <input type="tel" placeholder="Phone Number" />

          <select defaultValue="" required>
            <option value="" disabled>Select a Service</option>
            <option>Web Development</option>
            <option>Mobile App Development</option>
            <option>AI & Automation</option>
            <option>UI / UX Design</option>
          </select>

          <textarea
            placeholder="Tell us about your project..."
            rows="5"
            required
          />

          <button type="submit">Send Message ↗</button>
        </form>

      </section>
    </div>
  )
}

export default Contact
