function Home() {
  return (
    <>
      <section className="hero-card">
        <div>
          <div className="hero-badge">✨ New experience for modern shoppers</div>
          <h2 className="hero-title">Invest in everything, beautifully.</h2>
          <p className="hero-copy">
            Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.
          </p>
          <div className="hero-actions">
            <button className="primary-btn">Signup</button>
            <button className="secondary-btn">Explore products</button>
          </div>
        </div>
        <div className="hero-media">
          <img src="https://zerodha.com/static/images/landing.svg" alt="Hero preview" />
        </div>
      </section>

      <div className="features-grid">
        <div className="feature-card">
          <h3>Fast onboarding</h3>
          <p>Start with a smooth sign-up flow and discover the full catalog in seconds.</p>
        </div>
        <div className="feature-card">
          <h3>Curated picks</h3>
          <p>Browse featured products and discover new favorites from one elegant screen.</p>
        </div>
        <div className="feature-card">
          <h3>Built for focus</h3>
          <p>Clear hierarchy and simple actions keep the shopping experience calm and inspiring.</p>
        </div>
      </div>
    </>
  )
}

export default Home