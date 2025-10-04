import { GameIdea } from '../types';

interface IdeaCardProps {
  idea: GameIdea;
}

const relativeFormatter = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

const formatRelativeDate = (iso: string) => {
  const date = new Date(iso);
  const diff = date.getTime() - Date.now();
  const days = Math.round(diff / (1000 * 60 * 60 * 24));
  return relativeFormatter.format(days, 'day');
};

function IdeaCard({ idea }: IdeaCardProps) {
  return (
    <article className="idea-card">
      <header className="idea-card__header">
        <div>
          <p className="idea-card__genre">{idea.genre}</p>
          <h3 className="idea-card__title">{idea.title}</h3>
        </div>
        <span className={`idea-card__difficulty idea-card__difficulty--${idea.difficulty.toLowerCase()}`}>
          {idea.difficulty}
        </span>
      </header>

      <p className="idea-card__summary">{idea.summary}</p>

      <section className="idea-card__section">
        <h4 className="idea-card__section-title">Gameplay loop</h4>
        <p className="idea-card__text">{idea.gameplay}</p>
      </section>

      {idea.uniqueFeatures.length > 0 && (
        <section className="idea-card__section">
          <h4 className="idea-card__section-title">Unique mechanics</h4>
          <ul className="idea-card__list">
            {idea.uniqueFeatures.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>
      )}

      <div className="idea-card__meta">
        <div className="idea-card__meta-column">
          <span className="idea-card__meta-label">Audience</span>
          <span>{idea.audience}</span>
        </div>
        <div className="idea-card__meta-column">
          <span className="idea-card__meta-label">Art direction</span>
          <span>{idea.artStyle}</span>
        </div>
      </div>

      <div className="idea-card__meta idea-card__meta--wrap">
        {idea.platforms.length > 0 && (
          <div className="idea-card__meta-column">
            <span className="idea-card__meta-label">Platforms</span>
            <div className="idea-card__tags">
              {idea.platforms.map((platform) => (
                <span key={platform} className="idea-card__chip idea-card__chip--platform">
                  {platform}
                </span>
              ))}
            </div>
          </div>
        )}
        {idea.inspiration.length > 0 && (
          <div className="idea-card__meta-column">
            <span className="idea-card__meta-label">Inspiration</span>
            <div className="idea-card__tags">
              {idea.inspiration.map((item) => (
                <span key={item} className="idea-card__chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {idea.tags.length > 0 && (
        <footer className="idea-card__footer">
          {idea.tags.map((tag) => (
            <span key={tag} className="idea-card__chip idea-card__chip--tag">
              #{tag}
            </span>
          ))}
        </footer>
      )}

      <p className="idea-card__timestamp">Shared {formatRelativeDate(idea.createdAt)}</p>
    </article>
  );
}

export default IdeaCard;
