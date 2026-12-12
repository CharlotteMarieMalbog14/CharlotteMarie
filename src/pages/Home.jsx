import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Award, Braces, CalendarDays, Database, ExternalLink, Mail, Send, ShieldCheck } from 'lucide-react'
import ProjectCard from '../components/ProjectCard'
import { credentials } from '../data/credentials'
import { projects } from '../data/projects'

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Home() {
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const nextErrors = {}
      ;['name', 'email', 'subject', 'message'].forEach(field => {
        if (!String(data.get(field) || '').trim()) nextErrors[field] = 'This field is required.'
      })
    if (data.get('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.get('email')))) {
      nextErrors.email = 'Enter a valid email address.'
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true)
      event.currentTarget.reset()
    }
  }

  return (
    <>
      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-cloud hero-cloud--mid" aria-hidden="true" />
        <div className="hero-cloud hero-cloud--low" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <motion.div className="eyebrow" initial="hidden" animate="visible" variants={reveal} custom={0.05}>
              <span /> FRONTEND DEVELOPER / BSIT STUDENT
            </motion.div>
            <motion.h1 initial="hidden" animate="visible" variants={reveal} custom={0.12}>
              Building digital experiences with <em>purpose, creativity,</em> and code.
            </motion.h1>
            <motion.p className="hero-intro" initial="hidden" animate="visible" variants={reveal} custom={0.24}>
              Hi, I&apos;m Charlotte Marie Malbog, a third-year Information Technology student passionate about frontend development and modern web technologies.
            </motion.p>
            <motion.p className="hero-intro secondary" initial="hidden" animate="visible" variants={reveal} custom={0.32}>
              I enjoy creating clean, responsive, and intuitive interfaces while continuously developing my skills in web development and software design.
            </motion.p>
            <motion.div className="hero-actions" initial="hidden" animate="visible" variants={reveal} custom={0.42}>
              <a className="button button-primary" href="#projects">Explore My Work <ArrowUpRight size={17} /></a>
              <a className="button button-secondary" href="#contact">Get in Touch</a>
              <a className="button button-secondary" href="https://github.com/CharlotteMarieMalbog14/CharlotteMarie" target="_blank" rel="noreferrer"><ExternalLink size={16} /> View Source</a>
            </motion.div>
            <motion.p className="tagline" initial="hidden" animate="visible" variants={reveal} custom={0.5}>
              Learning, creating, and turning ideas into digital experiences.
            </motion.p>
          </div>

        </div>
        <a className="scroll-indicator" href="#about" aria-label="Scroll to about section"><span>SCROLL</span><ArrowDown size={14} /></a>
      </section>

      <section className="section about-section" id="about">
        <div className="container">
          <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} variants={reveal}>
            <span className="section-kicker">01 / About</span>
            <h2>Passionate about technology. <em>Driven by continuous learning.</em></h2>
          </motion.div>
          <motion.div className="about-grid" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={reveal}>
            <div className="about-aside">
              <span>Based in</span>
              <strong>Bacoor, Cavite</strong>
              <span>Currently studying</span>
              <strong>BS Information Technology</strong>
            </div>
            <div className="about-copy">
              <p>I&apos;m currently pursuing a Bachelor of Science in Information Technology at Cavite State University – Bacoor City Campus.</p>
              <p>My interests include frontend development, web application design, and building practical software solutions.</p>
              <p>Through academic activities and personal learning, I continue to explore technologies such as HTML, CSS, JavaScript, Python, Django, and MySQL.</p>
              <p>I believe good development is not only about writing code, but also about understanding problems, designing thoughtful solutions, and creating experiences that people can use.</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="container">
          <motion.div className="section-heading split-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
            <div><span className="section-kicker">02 / Selected work</span><h2>Selected projects</h2></div>
          </motion.div>
          <div className="project-grid">
            {projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
          </div>
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="container">
          <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
            <span className="section-kicker">03 / Skills</span>
            <h2>Technologies I&apos;m learning and working with.</h2>
          </motion.div>
          <div className="skill-groups">
            {[
              { title: 'Frontend', icon: <Braces size={20} />, items: ['HTML', 'CSS', 'JavaScript'] },
              { title: 'Backend', icon: <Braces size={20} />, items: ['Python', 'Django'] },
              { title: 'Database', icon: <Database size={20} />, items: ['MySQL'] },
            ].map((group, index) => (
              <motion.article className="skill-card" key={group.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
                <div className="skill-card-head">{group.icon}<span>{group.title}</span></div>
                <div className="skill-items">{group.items.map(item => <div key={item}><span>{item.slice(0, 2).toUpperCase()}</span><strong>{item}</strong></div>)}</div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section experience-section" id="experience">
        <div className="container experience-grid">
          <motion.div className="experience-title" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
            <span className="section-kicker">04 / Experience</span>
            <h2>Education &amp; growth.</h2>
          </motion.div>
          <motion.div className="timeline" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal}>
            <motion.article
              className="timeline-item current"
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="timeline-dot" />
              <span>Present</span>
              <h3>Bachelor of Science in Information Technology</h3>
              <p>Cavite State University – Bacoor City Campus</p>
              <small>Third Year Student</small>
            </motion.article>
            <motion.article
              className="timeline-item"
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="timeline-dot" />
              <span>Academic development</span>
              <h3>Academic Projects</h3>
              <p>Project planning and interface development for inventory, HR, and appointment systems.</p>
              <small>Interface previews: inventory, HR, and appointment scheduling.</small>
            </motion.article>
          </motion.div>
        </div>
        <div className="container credential-block">
          <motion.div className="section-heading credential-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
            <span className="section-kicker">Credentials &amp; learning</span>
            <h2>Recognized skills. <em>Curiosity in practice.</em></h2>
            <p>Certifications and learning events, presented with the exact titles and dates shown on the credentials. Scans are redacted for privacy.</p>
          </motion.div>
          <div className="credential-grid">
            {credentials.map((credential, index) => {
              const CredentialIcon = credential.icon === 'award'
                ? Award
                : credential.icon === 'shield'
                  ? ShieldCheck
                  : CalendarDays

              return (
                <motion.article
                  className={`credential-card ${credential.accent}`}
                  key={credential.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                >
                  <div className="credential-card-top">
                    <span className="credential-icon"><CredentialIcon size={20} /></span>
                    <span className="credential-kind">{credential.kind}</span>
                  </div>
                  <p className="credential-issuer">{credential.issuer}</p>
                  <h3>{credential.title}</h3>
                  <div className="credential-details">
                    <div><span>Issued</span><strong>{credential.issued}</strong></div>
                    {credential.validity
                      ? <div><span>Validity</span><strong>{credential.validity}</strong></div>
                      : <div><span>Format</span><strong>{credential.details}</strong></div>}
                  </div>
                  <a
                    className="credential-preview"
                    href={credential.image}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open redacted ${credential.title} certificate`}
                  >
                    <img src={credential.image} alt={`${credential.title} certificate scan, redacted for privacy`} loading="lazy" />
                    <span>View redacted certificate <ExternalLink size={14} /></span>
                  </a>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="container contact-grid">
          <motion.div className="contact-copy" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
            <span className="section-kicker">05 / Contact</span>
            <h2>Let&apos;s connect and create something meaningful.</h2>
            <p>I&apos;m always open to connecting with fellow developers, exploring new ideas, and learning through meaningful opportunities.</p>
            <div className="contact-links">
              <a href="mailto:Charlottemarie.malbog@cvsu.edu.ph"><Mail size={18} /><span><small>Email</small>Charlottemarie.malbog@cvsu.edu.ph</span></a>
              <a href="https://github.com/CharlotteMarieMalbog14" target="_blank" rel="noreferrer"><ExternalLink size={18} /><span><small>GitHub profile</small>CharlotteMarieMalbog14</span></a>
            </div>
          </motion.div>

          <motion.form className="contact-form" onSubmit={handleSubmit} noValidate initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="form-row">
              <label>Full Name<input name="name" type="text" placeholder="Your name" aria-invalid={!!errors.name} />{errors.name && <small>{errors.name}</small>}</label>
              <label>Email<input name="email" type="email" placeholder="you@example.com" aria-invalid={!!errors.email} />{errors.email && <small>{errors.email}</small>}</label>
            </div>
            <label>Subject<input name="subject" type="text" placeholder="What would you like to discuss?" aria-invalid={!!errors.subject} />{errors.subject && <small>{errors.subject}</small>}</label>
            <label>Message<textarea name="message" rows="5" placeholder="Tell me about your idea..." aria-invalid={!!errors.message} />{errors.message && <small>{errors.message}</small>}</label>
            <button className="button button-primary" type="submit">Send Message <Send size={16} /></button>
            {submitted && <p className="form-feedback" role="status">Thanks. Your message is prepared, but this form is not connected to a delivery service yet.</p>}
          </motion.form>
        </div>
      </section>
    </>
  )
}
