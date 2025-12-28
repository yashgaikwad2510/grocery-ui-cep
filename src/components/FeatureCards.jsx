import "../styles/featureCards.css"

export default function FeatureCards() {
  return (
    <section className="features">

      <div className="card">
        <div className="icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2l3 6 6 .9-4.5 4.3 1 6.8L12 17l-5.5 3 1-6.8L3 8.9 9 8z"/>
          </svg>
        </div>
        <h3>Peak Quality</h3>
        <p>See the season’s best</p>
      </div>

      <div className="card">
        <div className="icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 12v7a2 2 0 0 1-2 2H5l-3-3V5a2 2 0 0 1 2-2h7"/>
            <circle cx="16" cy="8" r="3"/>
          </svg>
        </div>
        <h3>Deals & Sales</h3>
        <p>Save more every day</p>
      </div>

      <div className="card">
        <div className="icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="1" y="3" width="15" height="13"/>
            <polygon points="16,8 20,8 23,11 23,16 16,16"/>
            <circle cx="5.5" cy="18.5" r="2.5"/>
            <circle cx="18.5" cy="18.5" r="2.5"/>
          </svg>
        </div>
        <h3>Fast Delivery</h3>
        <p>Right to your doorstep</p>
      </div>

      <div className="card">
        <div className="icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12h18"/>
            <path d="M4 12a8 8 0 0 1 16 0"/>
            <path d="M12 4v4"/>
          </svg>
        </div>
        <h3>Ready Meals</h3>
        <p>Cooked in minutes</p>
      </div>

    </section>
  )
}
