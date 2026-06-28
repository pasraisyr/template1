import HeroImage from '../assets/hero.jpg'

export const Hero = () => {
    return (
        <section className="hero-section">
            <div className="container hero-wrapper">
                <div className="hero-content">
                    <span className="hero-tag">Welcome to AuraStore</span>
                    <h1 className="hero-title">
                        Discover the Art of <br />
                        <span>Premium Living</span>
                    </h1>
                    <p className="hero-desc">
                        Curated collections that blend timeless elegance with modern design.
                        Experience luxury in every detail.
                    </p>
                    <div className="hero-buttons">
                        <button className="btn btn-primary">
                            Shop Now
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14" />
                                <path d="M12 5l7 7-7 7" />
                            </svg>
                        </button>
                        <button className="btn btn-secondary">
                            Explore Collections
                        </button>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="hero-blur-bg"></div>
                    <div className="hero-image">
                        <img
                            src={HeroImage}
                            alt="Premium Living"
                            className="product-image"
                        />
                        <div className="image-overlay"></div>
                    </div>
                </div>
            </div>
        </section>
    )
}