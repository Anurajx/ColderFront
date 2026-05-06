import { useState, useEffect } from 'react';
import './App.css';
import { Terminal, Code, FileText, ArrowRight, Zap, Sun, Moon } from 'lucide-react';

function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [isDark]);

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="nav-logo">
          <Terminal className="logo-icon" size={32} color="currentColor" strokeWidth={3} />
          <span>COLDER</span>
        </div>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button className="theme-toggle" onClick={() => setIsDark(!isDark)} aria-label="Toggle theme">
            {isDark ? <Sun size={24} /> : <Moon size={24} />}
          </button>
          <button className="neo-btn nav-cta">Login</button>
        </div>
      </nav>

      <main className="hero-section">
        <div className="hero-content">
          <div className="badge">🚀 The Ultimate Developer Resume Tool</div>
          <h1 className="hero-title">
            Turn Your Code Into A <span className="highlight-yellow">Standout</span> Resume.
          </h1>
          <p className="hero-subtitle">
            Colder automatically fetches your GitHub repos, LeetCode stats, and LinkedIn experience to build a beautiful, ATS-friendly resume in seconds. <br />
            Never update your resume manually again, it stays continuously synced with your profiles.
          </p>
          <div className="hero-actions">
            <button className="neo-btn primary-btn">
              Start For Free <ArrowRight size={24} strokeWidth={3} />
            </button>
            <button className="neo-btn secondary-btn">
              Watch Demo
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-value">100+</span>
              <span className="stat-label">ATS Themes</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">0</span>
              <span className="stat-label">Data Entry</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">24/7</span>
              <span className="stat-label">Auto-Sync</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="mockup-window">
            <div className="mockup-header">
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
            </div>
            <div className="mockup-body">
              <div className="email-row">
                <div className="avatar"></div>
                <div className="email-lines">
                  <div className="line short"></div>
                  <div className="line long"></div>
                </div>
                <div className="badge-small green">GitHub</div>
              </div>
              <div className="email-row active">
                <div className="avatar"></div>
                <div className="email-lines">
                  <div className="line medium"></div>
                  <div className="line long"></div>
                </div>
                <div className="badge-small blue">LinkedIn</div>
              </div>
              <div className="email-row">
                <div className="avatar"></div>
                <div className="email-lines">
                  <div className="line long"></div>
                  <div className="line short"></div>
                </div>
                <div className="badge-small yellow">LeetCode</div>
              </div>
            </div>
          </div>
          <div className="floating-element el-1"><Code size={32} fill="#ffeb3b" color="currentColor" strokeWidth={2}/></div>
          <div className="floating-element el-2"><FileText size={40} fill="#ff52d9" color="currentColor" strokeWidth={2}/></div>
          <div className="floating-element el-3"><Zap size={32} fill="#4facfe" color="currentColor" strokeWidth={2}/></div>
        </div>
      </main>



      <section className="features-section" id="features">
        <h2 className="section-title">How It Works</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon blue"><Zap size={32} color="currentColor" /></div>
            <h3>1. Connect</h3>
            <p>Link your GitHub, LinkedIn, and LeetCode accounts securely in one click.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon yellow"><Code size={32} color="currentColor" /></div>
            <h3>2. Analyze</h3>
            <p>Our AI automatically scans your repositories, problem-solving stats, and work history.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon pink"><FileText size={32} color="currentColor" /></div>
            <h3>3. Generate</h3>
            <p>Instantly download a highly-optimized, beautifully formatted PDF resume.</p>
          </div>
        </div>
      </section>

      <div className="marquee-container">
        <div className="marquee-content">
          <span>BUILD YOUR RESUME ON AUTOPILOT • ZERO DATA ENTRY • SEAMLESS GITHUB INTEGRATION • AUTOMATIC LEETCODE SYNC • ATS OPTIMIZED • </span>
          <span>BUILD YOUR RESUME ON AUTOPILOT • ZERO DATA ENTRY • SEAMLESS GITHUB INTEGRATION • AUTOMATIC LEETCODE SYNC • ATS OPTIMIZED • </span>
          <span>BUILD YOUR RESUME ON AUTOPILOT • ZERO DATA ENTRY • SEAMLESS GITHUB INTEGRATION • AUTOMATIC LEETCODE SYNC • ATS OPTIMIZED • </span>
          <span>BUILD YOUR RESUME ON AUTOPILOT • ZERO DATA ENTRY • SEAMLESS GITHUB INTEGRATION • AUTOMATIC LEETCODE SYNC • ATS OPTIMIZED • </span>
        </div>
      </div>

      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="nav-logo">
              <Terminal className="logo-icon" size={32} color="currentColor" strokeWidth={3} />
              <span>COLDER</span>
            </div>
            <p>Making resume building cool again.</p>
          </div>
          <div className="footer-links">
            <div className="link-column">
              <h4>Product</h4>
              <a href="#">Features</a>
              <a href="#">Pricing</a>
              <a href="#">Changelog</a>
            </div>
            <div className="link-column">
              <h4>Company</h4>
              <a href="#">About</a>
              <a href="#">Blog</a>
              <a href="#">Careers</a>
            </div>
            <div className="link-column">
              <h4>Legal</h4>
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Colder Inc. All rights reserved.</p>
          <div className="social-links">
            <a href="#" className="social-btn">IG</a>
            <a href="#" className="social-btn">IN</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
