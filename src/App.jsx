import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Check,
  Copy,
  Cpu,
  FileText,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import Navbar from './components/Navbar';
import VisionCanvas from './components/VisionCanvas';
import ProjectsSection from './components/ProjectsSection';
import ResumeModal from './components/ResumeModal';
import CommandPalette from './components/CommandPalette';
import { education, experiences, metrics, profile, skillGroups } from './data/resumeData';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const copyText = async (value, key) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard API may be unavailable in non-HTTPS contexts
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div id="top" className="lab-grid-bg">
      <Navbar onOpenResume={() => setResumeOpen(true)} onOpenPalette={() => setPaletteOpen(true)} />

      <main className="no-print">
        {/* HERO SECTION */}
        <section className="hero-section">
          <div className="container">
            <div className="hero-grid">
              <div>
                <div className="status-chip">
                  <span className="status-dot" />
                  <span>{profile.availability}</span>
                </div>

                <h1 className="hero-title">
                  <span className="hero-gradient">{profile.name}</span>
                </h1>
                <p className="hero-role">&gt;_ {profile.role}</p>
                <p className="hero-summary">{profile.summary}</p>

                <div className="hero-cta-row">
                  <a href="#projects" className="btn btn-primary">
                    <span>Explore Projects</span>
                    <ArrowRight size={16} />
                  </a>
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="btn btn-secondary"
                  >
                    <FileText size={16} />
                    <span>Printable Resume</span>
                  </button>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary"
                  >
                    <Linkedin size={16} />
                    <span>LinkedIn</span>
                  </a>
                </div>

                <div className="hero-meta-row">
                  <span className="hero-meta-item">
                    <MapPin size={15} color="#22d3ee" />
                    {profile.location}
                  </span>
                  <span className="hero-meta-item">
                    <Mail size={15} color="#22d3ee" />
                    {profile.email}
                  </span>
                </div>
              </div>

              <VisionCanvas />
            </div>

            {/* METRICS STRIP */}
            <div className="metrics-grid">
              {metrics.map((m) => (
                <div key={m.label} className="lab-card metric-card">
                  <div className={`metric-value ${m.accent}`}>{m.value}</div>
                  <div className="metric-label">{m.label}</div>
                  <div className="metric-detail">{m.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">
                <Briefcase size={14} /> // EXPERIENCE_LOG
              </span>
              <h2 className="section-title">Research &amp; Analytical Background</h2>
              <p className="section-subtitle">
                Hands-on deep learning research on autonomous-driving perception combined with
                rigorous, self-directed analytical preparation.
              </p>
            </div>

            <div className="timeline">
              {experiences.map((exp) => (
                <article key={exp.id} className="lab-card exp-card">
                  <div className="exp-top">
                    <div>
                      <h3 className="exp-title">{exp.title}</h3>
                      <p className="exp-org">{exp.organization}</p>
                    </div>
                    <span className="exp-period">{exp.period}</span>
                  </div>

                  <ul className="exp-list">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>

                  <div className="pill-row">
                    {exp.stack.map((tech) => (
                      <span key={tech} className="tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <ProjectsSection />

        {/* SKILLS MATRIX */}
        <section id="skills" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">
                <Cpu size={14} /> // TECHNICAL_STACK
              </span>
              <h2 className="section-title">Core Skills &amp; Tooling</h2>
              <p className="section-subtitle">
                From low-level C/C++ parallelization with OpenMP and MPI to Python deep learning
                workflows in TensorFlow, Keras, OpenCV, and MediaPipe.
              </p>
            </div>

            <div className="skills-grid">
              {skillGroups.map((group) => (
                <div key={group.id} className="lab-card skill-card">
                  <div className="skill-card-head">
                    <h3 className="skill-card-title">{group.title}</h3>
                    <span className="skill-code">{group.code}</span>
                  </div>
                  <div className="pill-row">
                    {group.items.map((item) => (
                      <span key={item} className="tech-pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">
                <GraduationCap size={14} /> // ACADEMIC_RECORD
              </span>
              <h2 className="section-title">Education</h2>
            </div>

            <div className="edu-grid">
              {education.map((edu, idx) => (
                <div key={idx} className="lab-card edu-card">
                  <div>
                    <h3 className="exp-title" style={{ fontSize: '1.1rem' }}>
                      {edu.degree}
                    </h3>
                    <p className="exp-org" style={{ marginTop: '0.2rem' }}>
                      {edu.institution}
                    </p>
                    <p style={{ margin: '0.45rem 0 0', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      {edu.detail}
                    </p>
                  </div>
                  <span className="exp-period">{edu.period}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">
                <Mail size={14} /> // CONTACT_CHANNEL
              </span>
              <h2 className="section-title">Let&apos;s Connect</h2>
              <p className="section-subtitle">
                Open to entry-level remote roles in Machine Learning, Data Analysis, and Software
                Engineering.
              </p>
            </div>

            <div className="contact-grid">
              <div className="lab-card contact-card" style={{ display: 'grid', gap: '0.9rem', alignContent: 'start' }}>
                <div className="contact-item">
                  <div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                      EMAIL
                    </div>
                    <div style={{ fontWeight: 500, marginTop: '0.15rem' }}>{profile.email}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(profile.email, 'email')}
                    className="btn btn-secondary"
                    style={{ padding: '0.42rem 0.75rem', fontSize: '0.8rem' }}
                  >
                    {copiedKey === 'email' ? <Check size={14} color="#34d399" /> : <Copy size={14} />}
                    <span>{copiedKey === 'email' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="contact-item">
                  <div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                      PHONE ({profile.phoneNote.toUpperCase()})
                    </div>
                    <div style={{ fontWeight: 500, marginTop: '0.15rem', display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                      <Phone size={14} color="#22d3ee" />
                      {profile.phone}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(profile.phone, 'phone')}
                    className="btn btn-secondary"
                    style={{ padding: '0.42rem 0.75rem', fontSize: '0.8rem' }}
                  >
                    {copiedKey === 'phone' ? <Check size={14} color="#34d399" /> : <Copy size={14} />}
                    <span>{copiedKey === 'phone' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-item"
                  style={{ transition: 'border-color 0.2s ease' }}
                >
                  <div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                      LINKEDIN
                    </div>
                    <div style={{ fontWeight: 500, marginTop: '0.15rem', color: 'var(--accent-cyan)' }}>
                      {profile.linkedinLabel}
                    </div>
                  </div>
                  <Linkedin size={18} color="#22d3ee" />
                </a>
              </div>

              <form className="lab-card contact-card contact-form" onSubmit={handleContactSubmit}>
                <h3 style={{ margin: '0 0 0.25rem', fontFamily: 'var(--font-display)' }}>
                  Send a Direct Message
                </h3>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  className="input-field"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                />
                <input
                  type="email"
                  required
                  placeholder="Your Email"
                  className="input-field"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                />
                <textarea
                  rows={4}
                  required
                  placeholder="Role details or message..."
                  className="input-field"
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                />
                <button type="submit" className="btn btn-primary">
                  <Send size={15} />
                  <span>Open Email Draft</span>
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer no-print">
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem' }}>
          <span>© {new Date().getFullYear()} {profile.name}. Built with React &amp; Vite.</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
            {profile.location}
          </span>
        </div>
      </footer>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenResume={() => setResumeOpen(true)}
      />
    </div>
  );
}
