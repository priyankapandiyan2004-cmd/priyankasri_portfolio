const items = [
  'REACT.JS',
  'NODE.JS',
  'MONGODB',
  'PYTHON',
  'JAVA',
  'SQL',
  'POWER BI',
  'FIGMA',
  'DATA ANALYTICS',
  'UI / UX',
]

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((group) => (
          <div className="marquee-group" key={group}>
            {items.map((item) => (
              <span className="marquee-item" key={`${group}-${item}`}>
                {item}
                <i />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
