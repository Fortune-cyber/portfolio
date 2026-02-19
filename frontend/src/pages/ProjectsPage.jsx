import { fallbackProjects, fetchProjects } from '../api.js'
import useAsyncData from '../hooks/useAsyncData.js'
import { DataState } from '../components/DataState.jsx'

export default function ProjectsPage() {
  const projectsState = useAsyncData(fetchProjects, fallbackProjects)
  const projects = projectsState.data

  return (
    <section className="section">
      <div className="section-header">
        <h2>Projects</h2>
        <p>Full list of recent work and experiments.</p>
      </div>
      <div className="grid">
        {projects.map((project) => (
          <article key={project.id || project.name} className="card">
            <div className="card-top">
              <span className="year">{project.year}</span>
              <div className="card-links">
                {project.url ? (
                  <a className="link" href={project.url}>
                    Live
                  </a>
                ) : null}
                {project.github_url ? (
                  <a className="link" href={project.github_url}>
                    GitHub
                  </a>
                ) : null}
              </div>
            </div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div className="stack">
              {(project.stack || []).map((tag) => (
                <span key={`${project.name}-${tag}`} className="chip">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
      <DataState
        loading={projectsState.loading}
        error={projectsState.error}
        fallbackText="Showing sample data. Connect the Django API to replace this."
      />
    </section>
  )
}
