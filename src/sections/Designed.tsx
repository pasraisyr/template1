export const Designed = () => {
  return (
    <section id="benefits" className="section" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        <h2 className="section-title">Designed for Ultimate Focus</h2>
        <p className="section-subtitle">
          Every product is refined over iterations to offer maximum desk utility while maintaining a sleek, modern, and uncluttered desktop environment.
        </p>
        
        <div className="features-grid">
          {/* Feature 1 */}
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
            </div>
            <h3 className="feature-title">Smart Glow Tech</h3>
            <p className="feature-desc">
              Adjust light warmth and brightness smoothly with subtle gesture recognition and automatic ambient schedules.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
            <h3 className="feature-title">Ergonomic Precision</h3>
            <p className="feature-desc">
              Crafted using solid premium materials to position your hands, wrist, and sight in their most comfortable, ergonomic states.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.65 14.39L22 12a10 10 0 1 0-14 9.41l.15-1.07a8 8 0 1 1 12.07-4.1l1.83-1.85z"/><path d="M12 8.5v3l2 1"/></svg>
            </div>
            <h3 className="feature-title">Eco-conscious Design</h3>
            <p className="feature-desc">
              We make use of sustainable woods, natural cork, recycled packaging, and ultra low-energy LEDs to respect our environment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
