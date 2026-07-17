import { FiArrowUp, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <a href="#hero" className="footer-logo"><span>A</span>lan<em>.</em></a>
        <p>Designing and building digital experiences<br />with clarity, craft, and curiosity.</p>
        <div className="footer-socials">
          <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
          <a href="https://twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter"><FiTwitter /></a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Alan. All rights reserved.</span>
        <span className="footer-status"><i /> Available for new projects</span>
        <a href="#hero">Back to top <FiArrowUp /></a>
      </div>
    </footer>
  )
}
