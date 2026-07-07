function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">Capturing Moments That Last Forever</h1>
        <p className="hero-subtitle">
          Professional photography that tells your unique story through stunning visuals.
          From portraits to landscapes, every frame is crafted with passion and precision.
        </p>
        <p className="hero-description">
          With over a decade of experience, we specialize in wedding, portrait, and
          commercial photography. Our team uses cutting-edge equipment and creative
          techniques to deliver breathtaking results that exceed expectations.
        </p>
        <div className="hero-buttons">
          <a href="#gallery" className="btn btn-primary">View Portfolio</a>
          <a href="#pricing" className="btn btn-secondary">Our Plans</a>
        </div>
      </div>
    </section>
  )
}

export default Hero
