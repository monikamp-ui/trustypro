
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <div>
        <h2>
          TRUSTY<span className="cyan">PRO</span>
        </h2>
        <p>Technology You Trust. Innovation You Deserve.</p>
      </div>

      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <p className="copyright">
        © {new Date().getFullYear()} TrustyPro. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer
