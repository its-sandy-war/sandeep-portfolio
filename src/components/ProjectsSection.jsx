import { useState } from 'react';
import { ChevronDown, ChevronUp, Terminal } from 'lucide-react';
import { projects } from '../data/resumeData';

const CATEGORIES = ['All', 'Computer Vision', 'HPC & Systems', 'Graphics'];

export default function ProjectsSection({
  cardStyle,
  textColor = 'var(--text-primary)',
  mutedColor = 'var(--text-secondary)',
  accentColor = 'var(--accent-cyan)',
  isLight = false,
  alignStart = false,
}) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedId, setExpandedId] = useState('yolo-perception');

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag" style={{ color: accentColor }}>
            <Terminal size={14} /> // PROJECTS_LAB
          </span>
          <h2 className="section-title" style={{ color: textColor }}>
            Selected Engineering &amp; Research Work
          </h2>
          <p className="section-subtitle" style={{ color: mutedColor }}>
            Computer vision pipelines, parallelized high-performance computing, and interactive
            OpenGL graphics — built from first principles in Python, C, and C++.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects by domain">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              style={
                isLight
                  ? {
                      background: activeCategory === cat ? accentColor : '#ffffff',
                      color: activeCategory === cat ? '#ffffff' : textColor,
                      borderColor: activeCategory === cat ? accentColor : 'var(--border-subtle)',
                    }
                  : undefined
              }
            >
              {cat}
            </button>
          ))}
        </div>

        <div
          className="projects-grid"
          style={alignStart ? { alignItems: 'start' } : undefined}
        >
          {filtered.map((project) => {
            const isOpen = expandedId === project.id;
            return (
              <article key={project.id} className="lab-card project-card" style={cardStyle}>
                <div>
                  <div className="project-head">
                    <span className="project-badge">{project.badge}</span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        color: mutedColor,
                      }}
                    >
                      {project.period}
                    </span>
                  </div>

                  <h3 className="project-title" style={{ color: textColor }}>{project.title}</h3>
                  <p className="project-subtitle" style={{ color: accentColor }}>{project.subtitle}</p>
                  <p className="project-desc" style={{ color: mutedColor }}>{project.description}</p>

                  {isOpen && (
                    <div
                      className="project-arch"
                      style={
                        isLight
                          ? { background: '#f8fafc', color: mutedColor, borderColor: 'var(--border-subtle)' }
                          : undefined
                      }
                    >
                      <strong
                        style={{
                          color: textColor,
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.76rem',
                        }}
                      >
                        PIPELINE &amp; IMPLEMENTATION
                      </strong>
                      <ul>
                        {project.architecture.map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div>
                  <div className="pill-row" style={{ marginBottom: '0.9rem' }}>
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="tech-pill"
                        style={
                          isLight
                            ? { background: '#f1f5f9', color: '#1e293b', borderColor: 'var(--border-subtle)' }
                            : undefined
                        }
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : project.id)}
                      className="icon-link"
                      style={{ background: 'none', border: 'none', padding: 0, color: mutedColor }}
                    >
                      {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                      <span>{isOpen ? 'Hide details' : 'Architecture details'}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
