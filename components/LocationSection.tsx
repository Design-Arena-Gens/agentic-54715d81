import { schedule } from "@/lib/siteData";

export function LocationSection() {
  return (
    <section className="container" id="schedule" aria-labelledby="schedule-title">
      <span className="pill">Where to find us</span>
      <h2 className="section-title" id="schedule-title">
        Weekly route & pop-ups
      </h2>
      <p className="section-subtitle">
        We chase the sunshine across the city. Track our regular stops and catch special night markets along the way.
      </p>
      <div className="grid grid-2">
        <div className="location-card">
          <h3>Route Highlights</h3>
          <div className="schedule" role="list">
            {schedule.map((stop) => (
              <div className="schedule-row" key={stop.day} role="listitem">
                <span>{stop.day}</span>
                <div>
                  <strong>{stop.location}</strong>
                  <div>{stop.time}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="divider" aria-hidden="true" />
          <div className="cta-punchcard">
            <strong>Punch Card</strong>
            <span>10th dog on us</span>
          </div>
        </div>
        <div className="location-map" role="img" aria-label="Stylized map representing Sunny Franks route" />
      </div>
    </section>
  );
}
