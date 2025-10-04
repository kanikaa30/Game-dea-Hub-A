import ProgressBar from '../components/ProgressBar';

interface Contribution {
  title: string;
  summary: string;
  impact: string;
  tags: string[];
}

interface Milestone {
  title: string;
  detail: string;
  period: string;
}

interface AvailabilitySlot {
  window: string;
  focus: string;
}

const contributionHighlights: Contribution[] = [
  {
    title: 'Echo Rift Odyssey audio systems',
    summary:
      'Crafted a spatial sound puzzle mechanic and produced a playtest-ready flow covering the four core islands.',
    impact: 'Featured in community showcase · Open to iteration partners',
    tags: ['Audio-first design', 'Co-op puzzle', 'Prototype ready']
  },
  {
    title: 'Luminous Lagoon narrative arc',
    summary: 'Partnered with narrative designers to frame the reef restoration questline and wrote branching dialogue beats.',
    impact: 'Improved player retention in milestone demo by 27%',
    tags: ['Narrative systems', 'Accessibility', 'UX research']
  },
  {
    title: 'Quantum Canteen kitchen loop',
    summary: 'Mapped paradox management UX, delivered Figma flows, and synced with engineers on timeline stitching logic.',
    impact: 'Ready for vertical slice · Seeking co-op playtesting crew',
    tags: ['Systems thinking', 'UI architecture', 'Production']
  }
];

const milestones: Milestone[] = [
  {
    title: 'Prototype sprint lead · Verdant Threads',
    detail: 'Guided cross-discipline squad through two-week idea validation to ship interactive textile editor.',
    period: 'August 2024'
  },
  {
    title: 'Guest mentor · Audio-Puzzle Jam',
    detail: 'Hosted workshop on sonic affordances and critiqued 18 student projects for flow and clarity.',
    period: 'June 2024'
  },
  {
    title: 'Panel speaker · Cozy Games Collective',
    detail: 'Shared insights on sustainable live ops for community-driven creative sandboxes.',
    period: 'April 2024'
  }
];

const availability: AvailabilitySlot[] = [
  { window: 'Mon · Wed · Fri', focus: 'Deep work sprints · Level design iteration' },
  { window: 'Thu', focus: 'Playtesting sessions · Feedback loops' },
  { window: 'Sat (bi-weekly)', focus: 'Coaching for emerging designers' }
];

const focusTags = ['Audio storytelling', 'Collaborative prototyping', 'Systems UX', 'Inclusive design'];
const toolset = ['Unity', 'Fmod', 'Notion', 'Figma', 'Miro'];
const contactNotes = ['Pacific Time (UTC-8)', 'She/Her', 'Replies within 24 hours'];

const contributor = {
  currentMilestone: 32,
  nextMilestone: 40
};

function ProfilePage() {
  return (
    <div className="profile-page">
      <section className="profile-hero">
        <div className="profile-hero__details">
          <div className="profile-hero__identity">
            <div className="profile-hero__avatar" aria-hidden="true">
              <span>KR</span>
            </div>
            <div>
              <h1 className="profile-hero__name">Kanika Raj</h1>
              <p className="profile-hero__role">Experience designer · Audio-first worlds</p>
            </div>
          </div>
          <p className="profile-hero__tagline">
            I design cooperative experiences that invite players to listen, adapt, and co-create. Currently iterating on
            sonic puzzle adventures and cozy community sims.
          </p>
          <ul className="profile-hero__meta">
            {focusTags.map((tag) => (
              <li key={tag} className="profile-pill">
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="profile-hero__stats">
          <div className="profile-hero__stat">
            <span className="profile-hero__stat-value">18</span>
            <span className="profile-hero__stat-label">Playtests facilitated</span>
          </div>
          <div className="profile-hero__stat">
            <span className="profile-hero__stat-value">6</span>
            <span className="profile-hero__stat-label">Prototype handoffs</span>
          </div>
          <div className="profile-hero__stat">
            <span className="profile-hero__stat-value">4</span>
            <span className="profile-hero__stat-label">Community jams hosted</span>
          </div>
          <div className="profile-hero__progress">
            <ProgressBar
              title="Contributor Milestone Progress"
              value={contributor.currentMilestone / contributor.nextMilestone}
              color="blue"
            />
            <p className="profile-hero__progress-text">
              {contributor.currentMilestone} of {contributor.nextMilestone} milestones celebrated this season.
            </p>
          </div>
        </div>
      </section>

      <div className="profile-layout">
        <section className="profile-column profile-column--main">
          <article className="profile-card">
            <header className="profile-card__header">
              <h2 className="profile-card__title">Contributions</h2>
              <p className="profile-card__subtitle">Latest concept work and collaboration invites.</p>
            </header>
            <ul className="profile-card__list">
              {contributionHighlights.map((entry) => (
                <li key={entry.title} className="profile-card__list-item">
                  <div className="profile-card__list-content">
                    <h3 className="profile-card__item-title">{entry.title}</h3>
                    <p className="profile-card__item-text">{entry.summary}</p>
                    <p className="profile-card__item-impact">{entry.impact}</p>
                    <div className="profile-tag-group">
                      {entry.tags.map((tag) => (
                        <span key={tag} className="profile-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </article>

          <article className="profile-card">
            <header className="profile-card__header">
              <h2 className="profile-card__title">Milestones</h2>
              <p className="profile-card__subtitle">Where the journey has recently led.</p>
            </header>
            <ul className="profile-timeline">
              {milestones.map((item) => (
                <li key={item.title} className="profile-timeline__item">
                  <div className="profile-timeline__marker" aria-hidden="true" />
                  <div className="profile-timeline__details">
                    <span className="profile-timeline__period">{item.period}</span>
                    <h3 className="profile-timeline__title">{item.title}</h3>
                    <p className="profile-timeline__text">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </article>
        </section>

        <aside className="profile-column profile-column--sidebar">
          <section className="profile-card">
            <header className="profile-card__header">
              <h2 className="profile-card__title">Availability</h2>
              <p className="profile-card__subtitle">Let&apos;s sync for co-creation.</p>
            </header>
            <ul className="profile-availability">
              {availability.map((slot) => (
                <li key={slot.window} className="profile-availability__item">
                  <span className="profile-availability__window">{slot.window}</span>
                  <span className="profile-availability__focus">{slot.focus}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="profile-card">
            <header className="profile-card__header">
              <h2 className="profile-card__title">Toolkit</h2>
              <p className="profile-card__subtitle">Everyday instruments for rapid iteration.</p>
            </header>
            <div className="profile-grid">
              {toolset.map((tool) => (
                <div key={tool} className="profile-grid__item">
                  {tool}
                </div>
              ))}
            </div>
          </section>

          <section className="profile-card">
            <header className="profile-card__header">
              <h2 className="profile-card__title">Contact</h2>
              <p className="profile-card__subtitle">Best ways to collaborate.</p>
            </header>
            <ul className="profile-contact">
              {contactNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
            <a className="profile-contact__cta" href="mailto:kanikaraj3026@gmail.com">
              Start a conversation
            </a>
          </section>
        </aside>
      </div>
    </div>
  );
}

export default ProfilePage;
