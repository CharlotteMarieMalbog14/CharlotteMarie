import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link, Navigate, useParams } from 'react-router-dom'
import ProjectMockup from '../components/ProjectMockup'
import { projects } from '../data/projects'

export default function CaseStudy() {
  const { projectId } = useParams()
  const index = projects.findIndex(project => project.id === projectId)
  if (index === -1) return <Navigate to="/404" replace />
  const project = projects[index]
  const previous = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]

  return (
    <article className={`case-study accent-${project.accent}`}>
      <header className="case-hero">
        <div className="container">
          <Link className="back-link" to="/#projects"><ArrowLeft size={16}/> Back to portfolio</Link>
          <motion.div className="case-title" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="case-kicker"><span>PROJECT {project.number}</span><span>{project.status}</span></div>
            <h1>{project.title}</h1>
            <p>{project.category}</p>
          </motion.div>
          <motion.div className="case-hero-visual" initial={{ opacity: 0, y: 35, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.85, delay: 0.12 }}>
            <div className="concept-ribbon">CONCEPT DESIGN</div>
            <ProjectMockup projectId={project.id} large />
          </motion.div>
        </div>
      </header>

      <section className="case-section">
        <div className="container case-overview">
          <div><span className="section-kicker">Project overview</span></div>
          <div>
            <h2>{project.shortDescription}</h2>
            <div className="case-facts">
              <div><span>Scope</span><strong>Static interface concept</strong></div>
              <div><span>Status</span><strong>{project.status}</strong></div>
              <div><span>Data</span><strong>Illustrative UI content</strong></div>
            </div>
          </div>
        </div>
      </section>

      <section className="case-section problem-section">
        <div className="container problem-grid">
          <div><span className="section-kicker">01 / Problem</span><h2>{project.problem}</h2></div>
          <div><span className="section-kicker">02 / Proposed solution</span><h2>{project.solution}</h2></div>
        </div>
      </section>

      <section className="case-section">
        <div className="container">
          <div className="case-heading-row"><div><span className="section-kicker">03 / Scope</span><h2>Planned features</h2></div><span>Concept roadmap</span></div>
          <div className="feature-grid">
            {project.features.map((feature, i) => (
              <motion.article key={feature} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
                <span>{String(i + 1).padStart(2, '0')}</span><h3>{feature}</h3>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="case-section workflow-section">
        <div className="container">
          <div className="case-heading-row"><div><span className="section-kicker">04 / Workflow</span><h2>System flow</h2></div></div>
          <div className="workflow">
            {[
              ['User', project.id === 'nexahr' ? 'HR or employee' : project.id === 'medisched' ? 'Patient or staff' : 'Business owner'],
              ['Interface', 'Responsive dashboard'],
              ['Application', 'Planned Django logic'],
              ['Database', 'MySQL records'],
            ].map(([label, detail], i) => (
              <motion.div
                className="workflow-step"
                key={label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
              >
                <span>{String(i + 1).padStart(2, '0')}</span><strong>{label}</strong><p>{detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="case-section">
        <div className="container">
          <div className="case-heading-row"><div><span className="section-kicker">05 / Interface</span><h2>Interface preview</h2></div><span>Concept designs</span></div>
          <div className="interface-grid">
            <div className="interface-main"><ProjectMockup projectId={project.id} large /></div>
            <div className="interface-detail">
              {project.features.slice(0, 3).map((feature, i) => (
                <motion.article
                  key={feature}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                >
                  <span>{String(i + 1).padStart(2, '0')}</span><div><strong>{feature}</strong><p>A proposed interface for clear, efficient interaction.</p></div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="case-section tech-section">
        <div className="container tech-grid">
          <div><span className="section-kicker">06 / Technology</span><h2>Preview implementation</h2></div>
          <div className="tech-stack-groups">
            <div><span>Used in this preview</span><div className="tech-list">{project.previewStack.map(tag => <span key={tag}>{tag}</span>)}</div></div>
            <div><span>Planned application stack (not implemented)</span><div className="tech-list">{project.plannedStack.map(tag => <span key={tag}>{tag}</span>)}</div></div>
          </div>
          <div className="development-role"><span>Preview scope</span><p>This is a static interface concept with illustrative screen data. Authentication, saved records, and backend processing are not connected.</p></div>
        </div>
      </section>

      <section className="case-status">
        <div className="container status-row">
          <div><span>Project status</span><strong>{project.status}</strong></div>
          <p>This page previews the interface concept; it is not a completed or working application.</p>
          <div className="status-links">
            <a href={project.sourceUrl} target="_blank" rel="noreferrer"><ExternalLink size={16}/> Source repository</a>
            <span>Working application not available</span>
          </div>
        </div>
      </section>

      <nav className="project-pager" aria-label="Project navigation">
        <Link to={`/projects/${previous.id}`}><span><ArrowLeft size={15}/> Previous</span><strong>{previous.title}</strong></Link>
        <Link to="/#projects" className="return-projects">Return to portfolio</Link>
        <Link to={`/projects/${next.id}`}><span>Next <ArrowRight size={15}/></span><strong>{next.title}</strong></Link>
      </nav>
    </article>
  )
}
