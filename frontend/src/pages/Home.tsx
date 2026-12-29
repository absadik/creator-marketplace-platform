import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Menu,
  X,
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

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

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
          <a className="login-button" href="#/login">Log in</a>
          <a className="primary-button" href="#/register">
            Get started <ArrowRight size={16} />
          </a>
        </div>

        <button
          className="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {menuOpen && (
        <nav className="mobile-panel">
          <a href="#how-it-works" onClick={closeMenu}>How it works</a>
          <a href="#businesses" onClick={closeMenu}>For businesses</a>
          <a href="#creators" onClick={closeMenu}>For creators</a>
          <a href="#trust" onClick={closeMenu}>Trust & safety</a>
          <a className="secondary-button" href="#/login">Log in</a>
          <a className="primary-button" href="#/register">Get started</a>
        </nav>
      )}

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
              <a href="#/register?type=advertiser" className="primary-button">
                I'm a business <ArrowRight size={17} />
              </a>
              <a href="#/register?type=creator" className="secondary-button">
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
                Example campaign
                <span className="visual-menu">•••</span>
              </div>

              <div className="campaign-heading">
                <div>
                  <small>ILLUSTRATION ONLY</small>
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
            <a href="#/register?type=advertiser" className="text-link">
              Create a business account <ArrowRight size={17} />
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
            <p>Managed invitations and clear agreements.</p>
          </div>
          <div className="audience-content">
            <span className="eyebrow">FOR CREATORS</span>
            <h2>Turn your creativity into meaningful partnerships.</h2>
            <p>
              Join as a creator. Our team reviews professionals and
              invites suitable ones to campaigns.
            </p>
            <a href="#/register?type=creator" className="text-link">
              Create a creator account <ArrowRight size={17} />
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
          <a className="light-button" href="#/register">
            Get started <ArrowRight size={17} />
          </a>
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

export default Home;
