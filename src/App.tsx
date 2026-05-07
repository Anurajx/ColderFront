import { useState, useEffect, useRef } from 'react';
import './App.css';
import { Terminal, Code, FileText, ArrowRight, Zap, Sun, Moon, Trash2 } from 'lucide-react';

interface Education {
  id: number;
  university: string;
  degree: string;
  date: string;
  gpa: string;
}

interface Experience {
  id: number;
  org: string;
  role: string;
  dates: string;
}

interface Project {
  id: number;
  name: string;
  desc: string;
  link: string;
}

interface ResumeData {
  personal: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zip: string;
  };
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: string;
  integrationIds: {
    github: string;
    leetcode: string;
    linkedin: string;
  };
}

const ResumePreview = ({ data }: { data: ResumeData }) => {
  return (
    <div className="resume-paper">
      <div className="resume-header">
        <h1 className="resume-name">{data.personal.firstName || 'YOUR'} {data.personal.lastName || 'NAME'}</h1>
        <div className="resume-contact">
          {data.personal.email && <span>{data.personal.email}</span>}
          {data.personal.phone && <span> • {data.personal.phone}</span>}
          {(data.personal.city || data.personal.state) && (
            <span> • {data.personal.city}{data.personal.city && data.personal.state ? ', ' : ''}{data.personal.state}</span>
          )}
        </div>
      </div>

      <div className="resume-section">
        <h2 className="resume-section-title">Education</h2>
        {data.education.map((edu) => (
          <div key={edu.id} className="resume-item">
            <div className="resume-item-header">
              <span className="resume-item-main">{edu.university || 'University Name'}</span>
              <span className="resume-item-date">{edu.date}</span>
            </div>
            <div className="resume-item-sub">
              <span>{edu.degree || 'Degree Name'}</span>
              {edu.gpa && <span> • GPA: {edu.gpa}</span>}
            </div>
          </div>
        ))}
      </div>

      <div className="resume-section">
        <h2 className="resume-section-title">Experience & Leadership</h2>
        {data.experience.map((exp) => (
          <div key={exp.id} className="resume-item">
            <div className="resume-item-header">
              <span className="resume-item-main">{exp.org || 'Organization'}</span>
              <span className="resume-item-date">{exp.dates}</span>
            </div>
            <div className="resume-item-sub">{exp.role || 'Your Role'}</div>
          </div>
        ))}
      </div>

      <div className="resume-section">
        <h2 className="resume-section-title">Projects</h2>
        {data.projects.map((proj) => (
          <div key={proj.id} className="resume-item">
            <div className="resume-item-header">
              <span className="resume-item-main">{proj.name || 'Project Name'}</span>
              <span className="resume-item-date">{proj.link}</span>
            </div>
            <div className="resume-item-sub">{proj.desc || 'Project description goes here...'}</div>
          </div>
        ))}
      </div>

      <div className="resume-section">
        <h2 className="resume-section-title">Skills & Technologies</h2>
        <p className="resume-skills">{data.skills || 'Your skills will appear here...'}</p>
      </div>
    </div>
  );
};

function App() {
  const [isDark, setIsDark] = useState(false);
  const [isAppMode, setIsAppMode] = useState(false);
  
  const [resumeData, setResumeData] = useState<ResumeData>({
    personal: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      zip: '',
    },
    education: [{ id: 1, university: '', degree: '', date: '', gpa: '' }],
    experience: [{ id: 1, org: '', role: '', dates: '' }],
    projects: [{ id: 1, name: '', desc: '', link: '' }],
    skills: '',
    integrationIds: {
      github: '',
      leetcode: '',
      linkedin: '',
    }
  });

  const handlePersonalChange = (field: keyof ResumeData['personal'], value: string) => {
    setResumeData(prev => ({
      ...prev,
      personal: { ...prev.personal, [field]: value }
    }));
  };

  const handleIntegrationChange = (field: keyof ResumeData['integrationIds'], value: string) => {
    setResumeData(prev => ({
      ...prev,
      integrationIds: { ...prev.integrationIds, [field]: value }
    }));
  };

  const updateEdu = (id: number, field: keyof Education, value: string) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu)
    }));
  };

  const addEducation = () => {
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, { id: Date.now(), university: '', degree: '', date: '', gpa: '' }]
    }));
  };

  const removeEducation = (id: number) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter(e => e.id !== id)
    }));
  };

  const updateExp = (id: number, field: keyof Experience, value: string) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map(exp => exp.id === id ? { ...exp, [field]: value } : exp)
    }));
  };

  const addExperience = () => {
    setResumeData(prev => ({
      ...prev,
      experience: [...prev.experience, { id: Date.now(), org: '', role: '', dates: '' }]
    }));
  };

  const removeExperience = (id: number) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.filter(e => e.id !== id)
    }));
  };

  const updateProj = (id: number, field: keyof Project, value: string) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.map(proj => proj.id === id ? { ...proj, [field]: value } : proj)
    }));
  };

  const addProject = () => {
    setResumeData(prev => ({
      ...prev,
      projects: [...prev.projects, { id: Date.now(), name: '', desc: '', link: '' }]
    }));
  };

  const removeProject = (id: number) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.filter(p => p.id !== id)
    }));
  };

  const fetchGithubInfo = () => {
    // Mock fetching info
    if (!resumeData.integrationIds.github) return;
    
    // Simulate fetching name and a few projects
    setResumeData(prev => ({
      ...prev,
      personal: { 
        ...prev.personal, 
        firstName: prev.personal.firstName || 'Linus', 
        lastName: prev.personal.lastName || 'Torvalds' 
      },
      projects: [
        { id: Date.now(), name: 'Linux Kernel', desc: 'A free and open-source operating system kernel.', link: 'github.com/torvalds/linux' },
        { id: Date.now() + 1, name: 'Git', desc: 'A distributed version control system.', link: 'github.com/torvalds/git' },
        ...prev.projects.filter(p => p.name !== '') // Remove empty placeholders
      ]
    }));
  };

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
        <div className="nav-logo" onClick={() => setIsAppMode(false)} style={{cursor: 'pointer'}}>
          <Terminal className="logo-icon" size={32} color="currentColor" strokeWidth={3} />
          <span>COLDER</span>
        </div>
        <div className="nav-links">
          <a href="#features" onClick={() => setIsAppMode(false)}>Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button className="theme-toggle" onClick={() => setIsDark(!isDark)} aria-label="Toggle theme">
            {isDark ? <Sun size={24} /> : <Moon size={24} />}
          </button>
          <button className="neo-btn nav-cta" onClick={() => setIsAppMode(true)}>
            {isAppMode ? "Exit App" : "Login"}
          </button>
        </div>
      </nav>

      {isAppMode ? (
        <div className="workspace-container">
          <div className="workspace-top-row">
            <div className="integrations-card-wrapper">
              <div className="workspace-card">
                <h2 className="workspace-title">Integrations</h2>
                
                <div className="input-group">
                  <label><Code size={16} /> GitHub ID</label>
                  <input 
                    type="text" 
                    className="neo-input" 
                    placeholder="e.g. torvalds" 
                    value={resumeData.integrationIds.github}
                    onChange={(e) => handleIntegrationChange('github', e.target.value)}
                  />
                  <button className="neo-btn utility-btn blue" onClick={fetchGithubInfo}>Fetch Info</button>
                </div>
                
                <div className="input-group">
                  <label><Zap size={16} /> LeetCode ID</label>
                  <input 
                    type="text" 
                    className="neo-input" 
                    placeholder="e.g. leetcode_user" 
                    value={resumeData.integrationIds.leetcode}
                    onChange={(e) => handleIntegrationChange('leetcode', e.target.value)}
                  />
                  <button className="neo-btn utility-btn yellow">Fetch Info</button>
                </div>
                
                <div className="input-group">
                  <label><FileText size={16} /> LinkedIn ID</label>
                  <input 
                    type="text" 
                    className="neo-input" 
                    placeholder="e.g. in/william" 
                    value={resumeData.integrationIds.linkedin}
                    onChange={(e) => handleIntegrationChange('linkedin', e.target.value)}
                  />
                  <button className="neo-btn utility-btn pink">Fetch Info</button>
                </div>
              </div>
            </div>

            <div className="workspace-preview-wrapper">
              <div className="workspace-preview">
                <div className="preview-header">
                  <h2 className="workspace-title" style={{ margin: 0, border: 'none' }}>Live Preview</h2>
                  <div className="badge">Auto-Sync Active</div>
                </div>
                <div className="preview-window">
                  <ResumePreview data={resumeData} />
                </div>
              </div>
            </div>
          </div>
          
          <div className="workspace-bottom-row">
            <div className="workspace-card bottom-card">
              <h2 className="workspace-title">Additional Details</h2>
              
              <div className="section-header" style={{marginTop: 0}}>
                <h3 className="workspace-subtitle">Personal Information</h3>
              </div>
              <div className="fields-horizontal-row">
                <div className="input-group">
                  <label>First Name</label>
                  <input 
                    type="text" 
                    className="neo-input" 
                    placeholder="e.g. John" 
                    value={resumeData.personal.firstName}
                    onChange={(e) => handlePersonalChange('firstName', e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label>Last Name</label>
                  <input 
                    type="text" 
                    className="neo-input" 
                    placeholder="e.g. Doe" 
                    value={resumeData.personal.lastName}
                    onChange={(e) => handlePersonalChange('lastName', e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label>Email</label>
                  <input 
                    type="email" 
                    className="neo-input" 
                    placeholder="john@harvard.edu" 
                    value={resumeData.personal.email}
                    onChange={(e) => handlePersonalChange('email', e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label>Phone Number</label>
                  <input 
                    type="text" 
                    className="neo-input" 
                    placeholder="(555) 123-4567" 
                    value={resumeData.personal.phone}
                    onChange={(e) => handlePersonalChange('phone', e.target.value)}
                  />
                </div>
              </div>
              <div className="fields-horizontal-row">
                <div className="input-group">
                  <label>Street Address</label>
                  <input 
                    type="text" 
                    className="neo-input" 
                    placeholder="Home or Campus Street Address" 
                    value={resumeData.personal.address}
                    onChange={(e) => handlePersonalChange('address', e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label>City</label>
                  <input 
                    type="text" 
                    className="neo-input" 
                    placeholder="Cambridge" 
                    value={resumeData.personal.city}
                    onChange={(e) => handlePersonalChange('city', e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label>State</label>
                  <input 
                    type="text" 
                    className="neo-input" 
                    placeholder="MA" 
                    value={resumeData.personal.state}
                    onChange={(e) => handlePersonalChange('state', e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label>Zip Code</label>
                  <input 
                    type="text" 
                    className="neo-input" 
                    placeholder="02138" 
                    value={resumeData.personal.zip}
                    onChange={(e) => handlePersonalChange('zip', e.target.value)}
                  />
                </div>
              </div>

              <div className="section-header">
                <h3 className="workspace-subtitle">Education</h3>
                <button className="add-btn" onClick={addEducation}>+ Add More</button>
              </div>
              {resumeData.education.map((item) => (
                <div key={`edu-${item.id}`} className="fields-horizontal-row">
                  <div className="input-group">
                    <label>University</label>
                    <input 
                      type="text" 
                      className="neo-input" 
                      placeholder="Harvard University" 
                      value={item.university}
                      onChange={(e) => updateEdu(item.id, 'university', e.target.value)}
                    />
                  </div>
                  <div className="input-group">
                    <label>Degree / Concentration</label>
                    <input 
                      type="text" 
                      className="neo-input" 
                      placeholder="B.S. Computer Science" 
                      value={item.degree}
                      onChange={(e) => updateEdu(item.id, 'degree', e.target.value)}
                    />
                  </div>
                  <div className="input-group">
                    <label>Graduation Date</label>
                    <input 
                      type="text" 
                      className="neo-input" 
                      placeholder="May 2026" 
                      value={item.date}
                      onChange={(e) => updateEdu(item.id, 'date', e.target.value)}
                    />
                  </div>
                  <div className="input-group">
                    <label>GPA (Optional)</label>
                    <input 
                      type="text" 
                      className="neo-input" 
                      placeholder="3.9" 
                      value={item.gpa}
                      onChange={(e) => updateEdu(item.id, 'gpa', e.target.value)}
                    />
                  </div>
                  {resumeData.education.length > 1 && (
                    <div className="input-group" style={{ flex: '0 0 auto', minWidth: 'auto', justifyContent: 'flex-end', paddingBottom: '0.1rem' }}>
                      <button className="neo-btn utility-btn pink" onClick={() => removeEducation(item.id)} style={{ padding: '0.6rem' }} aria-label="Delete">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  )}
                </div>
              ))}

              <div className="section-header">
                <h3 className="workspace-subtitle">Experience & Leadership</h3>
                <button className="add-btn" onClick={addExperience}>+ Add More</button>
              </div>
              {resumeData.experience.map((item) => (
                <div key={`exp-${item.id}`} className="fields-horizontal-row">
                  <div className="input-group">
                    <label>Organization</label>
                    <input 
                      type="text" 
                      className="neo-input" 
                      placeholder="Tech Company Inc." 
                      value={item.org}
                      onChange={(e) => updateExp(item.id, 'org', e.target.value)}
                    />
                  </div>
                  <div className="input-group">
                    <label>Role</label>
                    <input 
                      type="text" 
                      className="neo-input" 
                      placeholder="Software Engineer Intern" 
                      value={item.role}
                      onChange={(e) => updateExp(item.id, 'role', e.target.value)}
                    />
                  </div>
                  <div className="input-group">
                    <label>Dates</label>
                    <input 
                      type="text" 
                      className="neo-input" 
                      placeholder="Jun 2025 - Aug 2025" 
                      value={item.dates}
                      onChange={(e) => updateExp(item.id, 'dates', e.target.value)}
                    />
                  </div>
                  {resumeData.experience.length > 1 && (
                    <div className="input-group" style={{ flex: '0 0 auto', minWidth: 'auto', justifyContent: 'flex-end', paddingBottom: '0.1rem' }}>
                      <button className="neo-btn utility-btn pink" onClick={() => removeExperience(item.id)} style={{ padding: '0.6rem' }} aria-label="Delete">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  )}
                </div>
              ))}

              <div className="section-header">
                <h3 className="workspace-subtitle">Projects</h3>
                <button className="add-btn" onClick={addProject}>+ Add More</button>
              </div>
              {resumeData.projects.map((item) => (
                <div key={`proj-${item.id}`} className="fields-horizontal-row">
                  <div className="input-group">
                    <label>Project Name</label>
                    <input 
                      type="text" 
                      className="neo-input" 
                      placeholder="Resume Builder" 
                      value={item.name}
                      onChange={(e) => updateProj(item.id, 'name', e.target.value)}
                    />
                  </div>
                  <div className="input-group" style={{ flex: 2 }}>
                    <label>Description</label>
                    <input 
                      type="text" 
                      className="neo-input" 
                      placeholder="A cool web app built with React..." 
                      value={item.desc}
                      onChange={(e) => updateProj(item.id, 'desc', e.target.value)}
                    />
                  </div>
                  <div className="input-group">
                    <label>Link / Repo</label>
                    <input 
                      type="text" 
                      className="neo-input" 
                      placeholder="github.com/..." 
                      value={item.link}
                      onChange={(e) => updateProj(item.id, 'link', e.target.value)}
                    />
                  </div>
                  {resumeData.projects.length > 1 && (
                    <div className="input-group" style={{ flex: '0 0 auto', minWidth: 'auto', justifyContent: 'flex-end', paddingBottom: '0.1rem' }}>
                      <button className="neo-btn utility-btn pink" onClick={() => removeProject(item.id)} style={{ padding: '0.6rem' }} aria-label="Delete">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  )}
                </div>
              ))}

              <div className="section-header">
                <h3 className="workspace-subtitle">Skills</h3>
              </div>
              <div className="fields-horizontal-row">
                <div className="input-group">
                  <label>Languages & Technologies</label>
                  <input 
                    type="text" 
                    className="neo-input" 
                    placeholder="Python, Java, React, SQL..." 
                    value={resumeData.skills}
                    onChange={(e) => setResumeData(prev => ({ ...prev, skills: e.target.value }))}
                  />
                </div>
              </div>

              <div style={{ marginTop: '1rem', paddingTop: '2rem', borderTop: '2px solid var(--border-color)' }}>
                <button className="neo-btn primary-btn" style={{ width: '100%', justifyContent: 'center' }}>
                  Generate Resume <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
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
                <button className="neo-btn primary-btn" onClick={() => setIsAppMode(true)}>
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
        </>
      )}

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
