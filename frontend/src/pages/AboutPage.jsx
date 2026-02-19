import { fallbackProfile, fetchProfile } from '../api.js'
import useAsyncData from '../hooks/useAsyncData.js'
import { DataState } from '../components/DataState.jsx'

export default function AboutPage() {
  const profileState = useAsyncData(fetchProfile, fallbackProfile)
  const profile = profileState.data
  const focusList = (profile?.focus || []).slice(0, 10)

  return (
    <section className="section">
      <div className="section-header">
        <h2>About</h2>
        <p>More detail about how I work, what I care about, and my stack.</p>
      </div>
      <div className="about-hero">
        {profile?.about_image || profile?.image || profile?.image_url ? (
          <img
            src={profile.about_image || profile.image || profile.image_url}
            alt={profile.name}
          />
        ) : (
          <div className="about-hero-placeholder">
            {profile?.name?.slice(0, 2) || 'FN'}
          </div>
        )}
      </div>
      <div className="about-grid">
        <div className="about-body">
          <p>
            I’m Fortune Nwakanma, a fullstack developer who builds thoughtful
            web products from the UI down to the backend. I focus on clarity,
            performance, and shipping clean, maintainable systems.
          </p>
          <p>
            My strengths sit at the intersection of product design and
            engineering. I love shaping an idea into something fast, usable,
            and reliable—whether that’s a marketing site, a dashboard, or a
            production API.
          </p>
          <p>
            I work primarily with React, Django, and modern JavaScript, and I’m
            comfortable integrating services, APIs, and lightweight infra.
          </p>
        </div>
        <div className="about-card">
          <div>
            <span className="label">Location</span>
            <p>{profile?.location}</p>
          </div>
          <div>
            <span className="label">Email</span>
            <p>{profile?.email}</p>
          </div>
          <div>
            <span className="label">Tech stack</span>
            <div className="stack">
              {focusList.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <DataState
        loading={profileState.loading}
        error={profileState.error}
        fallbackText="Showing sample data. Connect the Django API to replace this."
      />
    </section>
  )
}
