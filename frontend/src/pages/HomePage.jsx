import { Link } from 'react-router-dom'
import {
  fallbackProfile,
  fallbackProjects,
  fetchProfile,
  fetchFeaturedProjects,
  fetchHomepageSections,
} from '../api.js'
import useAsyncData from '../hooks/useAsyncData.js'
import { DataState } from '../components/DataState.jsx'

export default function HomePage() {
  const profileState = useAsyncData(fetchProfile, fallbackProfile)
  const projectsState = useAsyncData(fetchFeaturedProjects, fallbackProjects)
  const sectionsState = useAsyncData(fetchHomepageSections, [])
  const profile = profileState.data
  const projects = projectsState.data
  const sections = sectionsState.data

  const focusList = (profile?.focus || []).slice(0, 8)
  const previewProjects = projects.slice(0, 3)
  const heroImage = sections.find((section) => section.image)?.image

  return (
    <>
      <section className="hero">
        <div className="hero-top">
          <div>
            <p className="eyebrow">Available for selective projects</p>
            <h1>{profile?.title || 'Portfolio'}</h1>
            <p className="lead">{profile?.summary}</p>
          </div>
          <div className="portrait">
            {heroImage || profile?.image || profile?.image_url ? (
              <img
                src={heroImage || profile.image || profile.image_url}
                alt={profile.name}
              />
            ) : (
              <div className="portrait-placeholder">
                {profile?.name?.slice(0, 2) || 'FN'}
              </div>
            )}
          </div>
        </div>
        <div className="hero-actions">
          <Link className="button primary" to="/contact">
            Start a project
          </Link>
          <Link className="button ghost" to="/projects">
            View work
          </Link>
        </div>
        <div className="focus">
          {focusList.map((item) => (
            <span key={item} className="chip">
              {item}
            </span>
          ))}
        </div>
      </section>

      {sections.map((section) => (
        <section key={section.id} className="section split highlight">
          <div>
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </div>
          <div className="metrics">
            {(section.metrics || []).map((item, index) => (
              <div key={`${section.id}-${index}`}>
                <span className="label">{item.label}</span>
                <p>{item.value}</p>
              </div>
            ))}
          </div>
        </section>
      ))}

      <section className="section">
        <div className="section-header">
          <h2>Selected Projects</h2>
          <p>
            A mix of product work, systems thinking, and lightweight
            prototypes.
          </p>
        </div>
        <div className="grid">
          {previewProjects.map((project) => (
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
          loading={projectsState.loading || profileState.loading}
          error={projectsState.error || profileState.error || sectionsState.error}
          fallbackText="Showing sample data. Connect the Django API to replace this."
        />
        <div className="section-actions">
          <Link className="button ghost" to="/projects">
            View more projects
          </Link>
        </div>
      </section>

      <section id="about" className="section split">
        <div>
          <h2>About</h2>
          <p>
            I build interfaces that feel calm and intentional, backed by
            services that are stable and easy to evolve. My focus is on
            React, Django, and clean collaboration.
          </p>
        </div>
        <div className="details">
          <div>
            <span className="label">Location</span>
            <p>{profile?.location}</p>
          </div>
          <div>
            <span className="label">Email</span>
            <p>{profile?.email}</p>
          </div>
        </div>
      </section>
      <div className="section-actions">
        <Link className="button ghost" to="/about">
          Learn more about me
        </Link>
      </div>
      <div className="section-actions">
        <Link className="button primary" to="/contact">
          Let’s talk
        </Link>
      </div>
    </>
  )
}
