import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ProjectMockup from './ProjectMockup'

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      className={`project-card accent-${project.accent}`}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.08 }}
    >
      <Link className="project-visual" to={`/projects/${project.id}`} aria-label={`View ${project.title} case study`}>
        <div className="visual-label"><span>PROJECT {project.number}</span><span>{project.status}</span></div>
        <ProjectMockup projectId={project.id} />
      </Link>
      <div className="project-info">
        <div className="project-meta"><span>{project.category}</span><span>{project.status}</span></div>
        <h3>{project.title}</h3>
        <p>{project.shortDescription}</p>
        <div className="tag-row">{project.previewStack.slice(0, 4).map(tag => <span key={tag}>{tag}</span>)}</div>
        <Link className="text-link" to={`/projects/${project.id}`}>View Case Study <ArrowUpRight size={17} /></Link>
      </div>
    </motion.article>
  )
}
