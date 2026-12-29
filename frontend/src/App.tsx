import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Menu,
  ShieldCheck,
  Users,
  Megaphone,
  BarChart3,
  Handshake,
  Instagram,
  Youtube,
  Video,
  Sparkles
} from "lucide-react";

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <a className="logo" href="/">
          <span className="logo-mark">C</span>
          <span>CreatorMarket</span>
        </a>

        <nav className="nav-links">
          <a href="#how-it-works">How it works</a>
          <a href="#businesses">For businesses</a>
          <a href="#creators">For creators</a>
          <a href="#trust">Trust & safety</a>
        </nav>

        <div className="nav-actions">
          <button className="login-button" onClick={() => alert("Login will be connected soon.")}>
            Log in
          </button>
          <button className="primary-button" onClick={() => alert("Registration will be available soon.")}>
            Get started <ArrowRight size={16} />
          </button>
        </div>

        <button className="mobile-menu" aria-label="Open menu">
          <Menu />
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow">
              <Sparkles size={15} />
              A smarter way to work together
            </div>

            <h1>
              Great brands.
              <br />
              <span>Great creators.</span>
              <br />
              Real results.
            </h1>

            <p className="hero-description">
              We make creator partnerships simpler. Businesses find
              the right voices, and creators find meaningful
              opportunities — all in one managed marketplace.
            </p>

            <div className="hero-actions">
              <a href="#businesses" className="primary-button">
                I'm a business <ArrowRight size={17} />
              </a>
              <a href="#creators" className="secondary-button">
                I'm a creator
              </a>
            </div>

            <div className="hero-trust">
              <ShieldCheck size={18} />
              Managed partnerships. Clear agreements. Trusted delivery.
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card main-visual-card">
              <div className="visual-top">
                <span className="status-dot" />
                Campaign overview
                <span className="visual-menu">•••</span>
              </div>

              <div className="campaign-heading">
                <div>
                  <small>ACTIVE CAMPAIGN</small>
                  <h3>Summer Brand Story</h3>
                </div>
                <span className="campaign-tag">In progress</span>
              </div>

              <div className="campaign-stats">
                <div>
                  <strong>05</strong>
                  <small>Creators</small>
                </div>
                <div>
                  <strong>12</strong>
                  <small>Deliverables</small>
                </div>
                <div>
                  <strong>80%</strong>
                  <small>Completed</small>
                </div>
              </div>

              <div className="progress-label">
                <span>Campaign progress</span>
                <strong>80%</strong>
              </div>
              <div className="progress-track">
                <div className="progress-fill" />
              </div>

              <div className="creator-list">
                <div className="creator-avatar avatar-one">A</div>
                <div className="creator-avatar avatar-two">M</div>
                <div className="creator-avatar avatar-three">K</div>
                <div className="creator-avatar avatar-four">+</div>
                <span>Creators working together</span>
              </div>
            </div>

            <div className="floating-card floating-top">
              <CheckCircle2 size={20} />
              <div>
                <strong>Creator approved</strong>
                <small>Campaign milestone</small>
              </div>
            </div>

            <div className="floating-card floating-bottom">
              <BarChart3 size={21} />
              <div>
                <strong>Clear reporting</strong>
                <small>Track every deliverable</small>
              </div>
            </div>
          </div>
        </section>

        <section className="trust-strip" id="trust">
          <span>BUILT AROUND TRUST</span>
          <div><ShieldCheck size={19} /> Vetted partnerships</div>
          <div><Handshake size={19} /> Clear agreements</div>
          <div><CheckCircle2 size={19} /> Verified delivery</div>
          <div><Users size={19} /> Human support</div>
        </section>

        <section className="section workflow" id="how-it-works">
          <div className="section-heading">
            <span className="eyebrow">SIMPLE BY DESIGN</span>
            <h2>From first brief to final delivery.</h2>
            <p>
              A guided process that keeps campaigns organised,
              transparent and moving forward.
            </p>
          </div>

          <div className="workflow-grid">
            <article className="workflow-card">
              <span className="step-number">01</span>
              <div className="workflow-icon"><Megaphone /></div>
              <h3>Share your campaign</h3>
              <p>
                Tell us about your goals, audience, budget and the
                creators you want to reach.
              </p>
            </article>

            <article className="workflow-card">
              <span className="step-number">02</span>
              <div className="workflow-icon"><Users /></div>
              <h3>Get matched</h3>
              <p>
                Our team reviews your brief and helps identify
                suitable creators for your campaign.
              </p>
            </article>

            <article className="workflow-card">
              <span className="step-number">03</span>
              <div className="workflow-icon"><Video /></div>
              <h3>Review the work</h3>
              <p>
                Manage agreements, content submissions, feedback
                and approvals in one place.
              </p>
            </article>

            <article className="workflow-card">
              <span className="step-number">04</span>
              <div className="workflow-icon"><BarChart3 /></div>
              <h3>Track delivery</h3>
              <p>
                Follow campaign progress and keep a clear record
                of completed deliverables.
              </p>
            </article>
          </div>
        </section>

        <section className="audience-section" id="businesses">
          <div className="audience-content">
            <span className="eyebrow">FOR BUSINESSES</span>
            <h2>Find the right creators for your next campaign.</h2>
            <p>
              You bring the vision. We help coordinate the
              partnership, creator selection, agreements and
              campaign delivery.
            </p>
            <a href="#get-started" className="text-link">
              Explore business partnerships <ArrowRight size={17} />
            </a>
          </div>
          <div className="audience-visual business-visual">
            <div className="audience-icon"><Megaphone size={34} /></div>
            <h3>Your campaign, organised.</h3>
            <p>Briefs · Matching · Approvals · Reporting</p>
          </div>
        </section>

        <section className="audience-section creator-section" id="creators">
          <div className="audience-visual creator-visual">
            <div className="social-icons">
              <span><Instagram /></span>
              <span><Youtube /></span>
              <span><Video /></span>
            </div>
            <h3>Your creativity deserves opportunity.</h3>
            <p>Discover campaigns and build trusted partnerships.</p>
          </div>
          <div className="audience-content">
            <span className="eyebrow">FOR CREATORS</span>
            <h2>Turn your creativity into meaningful partnerships.</h2>
            <p>
              Build your profile, discover suitable opportunities,
              apply to campaigns and manage your deliverables.
            </p>
            <a href="#get-started" className="text-link">
              Discover creator opportunities <ArrowRight size={17} />
            </a>
          </div>
        </section>

        <section className="final-cta" id="get-started">
          <span className="eyebrow">LET'S BUILD SOMETHING</span>
          <h2>Better partnerships start with a conversation.</h2>
          <p>
            Whether you're building a brand or creating content,
            there's a place for you here.
          </p>
          <button className="light-button" onClick={() => alert("Registration will be connected soon.")}>
            Get started <ArrowRight size={17} />
          </button>
        </section>
      </main>

      <footer className="footer">
        <a className="logo" href="/">
          <span className="logo-mark">C</span>
          <span>CreatorMarket</span>
        </a>
        <p>Building better connections between brands and creators.</p>
        <span>© 2026 Creator Marketplace. All rights reserved.</span>
      </footer>
    </div>
  );
}

export default App;
