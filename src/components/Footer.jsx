import { Heart } from 'lucide-react'
import { profile } from '../data/portfolio.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <a className="footer-brand" href="#top">
          <span className="brand-mark">PS</span>
          <span>
            PRIYANKA<span>SRI</span>
          </span>
        </a>
        <p className="footer-note">
          Designed &amp; built with intent — React, Three.js and a lot of attention to detail.
        </p>
      </div>
      <div className="footer-bottom">
        <span className="mono">© 2026 PRIYANKASRI S. ALL RIGHTS RESERVED.</span>
        <span className="mono footer-made">
          MADE WITH <Heart size={11} fill="currentColor" /> IN 3D
        </span>
        <span className="mono">FULL-STACK · UI/UX · DATA</span>
      </div>
    </footer>
  )
}
