const items = [
  "MOQ from 5,000 L on trial orders",
  "ISCC EU certified UCO programme",
  "DDP shipping to 60+ countries",
  "RSPO segregated palm available",
  "Q3 2026 origin tour — Andalucía, July 14",
];

export function AnnouncementBar() {
  return (
    <div className="announce">
      <div className="announce-track">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="announce-item">
            <span className="announce-dot" />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
