import { ArrowUpRight, Trophy } from 'lucide-react'
import SectionHead, { Reveal } from './SectionHead.jsx'
import CertificateGallery from './showcase/CertificateGallery.jsx'
import { award, certifications, certificatesPdf, languages } from '../data/portfolio.js'

const asset = (path) => `${import.meta.env.BASE_URL}${path}`

export default function Certifications() {
  return (
    <section className="section certifications" id="certifications">
      <Reveal>
        <SectionHead
          eyebrow="About / Recognition"
          title="Certifications"
          number="06"
          meta="Sixteen credentials across data, AI, development, internships and workshops — every original certificate page included."
        />
      </Reveal>

      <Reveal delay={0.05}>
        <CertificateGallery certifications={certifications} variant="classic" />
      </Reveal>

      <Reveal className="award-row" delay={0.08}>
        <span className="award-icon">
          <Trophy size={20} />
        </span>
        <p>{award}</p>
        <span className="award-tag mono">WINNER</span>
      </Reveal>

      <Reveal className="language-row" delay={0.12}>
        <span className="mono language-label">LANGUAGES</span>
        {languages.map((language) => (
          <span className="language-pill" key={language}>
            {language}
          </span>
        ))}
        <a
          className="language-pill language-pill-link"
          href={asset(certificatesPdf)}
          target="_blank"
          rel="noreferrer noopener"
        >
          Combined certificate PDF <ArrowUpRight size={13} />
        </a>
      </Reveal>
    </section>
  )
}
