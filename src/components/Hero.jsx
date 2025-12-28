import "../styles/hero.css"

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-box">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
        >
          <source
            src="hero.mp4"
            type="video/mp4"
          />
        </video>
      </div>
    </section>
  )
}
