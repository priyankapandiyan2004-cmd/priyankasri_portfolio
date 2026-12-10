import CertificateGallery from '../showcase/CertificateGallery.jsx'

export default function CertificationsPanel({ door }) {
  const { certifications, note } = door.panel

  return (
    <div className="dx-certs">
      <div className="dx-statline mono">
        <span>{String(certifications.length).padStart(2, '0')} CREDENTIALS</span>
        <span>{certifications.length} ORIGINAL PAGES</span>
        <span>LEARNING / 2022—2026</span>
      </div>

      <p className="dx-note">{note}</p>

      <CertificateGallery certifications={certifications} variant="doors" />
    </div>
  )
}
