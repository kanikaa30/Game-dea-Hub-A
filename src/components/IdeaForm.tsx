import { useMemo, useState } from 'react';
import type { DifficultyLevel, GameIdea } from '../types';

interface IdeaFormProps {
  difficulties: DifficultyLevel[];
  onCreate: (idea: GameIdea) => void;
}

type FormState = {
  title: string;
  summary: string;
  genre: string;
  difficulty: DifficultyLevel;
  gameplay: string;
  uniqueFeatures: string;
  audience: string;
  artStyle: string;
  inspiration: string;
  platforms: string;
  tags: string;
};

const splitList = (value: string) =>
  value
    .split(/\n|,/)
    .map((entry) => entry.trim())
    .filter(Boolean);

const defaultFormState = (difficulty: DifficultyLevel): FormState => ({
  title: '',
  summary: '',
  genre: '',
  difficulty,
  gameplay: '',
  uniqueFeatures: '',
  audience: '',
  artStyle: '',
  inspiration: '',
  platforms: '',
  tags: ''
});

function IdeaForm({ difficulties, onCreate }: IdeaFormProps) {
  const [formState, setFormState] = useState<FormState>(() => defaultFormState(difficulties[0] ?? 'Moderate'));
  const [error, setError] = useState<string | null>(null);

  const isFormReady = useMemo(() => {
    return formState.title.trim() && formState.summary.trim() && formState.gameplay.trim();
  }, [formState.gameplay, formState.summary, formState.title]);

  const resetForm = () => {
    setFormState(defaultFormState(difficulties[0] ?? 'Moderate'));
    setError(null);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isFormReady) {
      setError('Please complete the title, summary, and gameplay description.');
      return;
    }

    const now = new Date().toISOString();
    const newIdea: GameIdea = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      title: formState.title.trim(),
      summary: formState.summary.trim(),
      genre: formState.genre.trim() || 'Uncategorized',
      difficulty: formState.difficulty,
      gameplay: formState.gameplay.trim(),
      uniqueFeatures: splitList(formState.uniqueFeatures),
      audience: formState.audience.trim() || 'General audience',
      artStyle: formState.artStyle.trim() || 'To be defined',
      inspiration: splitList(formState.inspiration),
      platforms: splitList(formState.platforms),
      tags: splitList(formState.tags),
      createdAt: now
    };

    onCreate(newIdea);
    resetForm();
  };

  const updateField = <Key extends keyof FormState>(key: Key, value: FormState[Key]) => {
    setFormState((prev) => ({ ...prev, [key]: value }));
    setError(null);
  };

  return (
    <section className="idea-form">
      <div className="idea-form__header">
        <h2 className="idea-form__title">Pitch a fresh concept</h2>
        <p className="idea-form__description">
          Provide a snapshot of your idea. You can refine it later with art references, prototypes, or playtesting notes.
        </p>
      </div>
      <form className="idea-form__body" onSubmit={handleSubmit}>
        <div className="idea-form__field">
          <label className="idea-form__label" htmlFor="idea-title">
            Title
          </label>
          <input
            id="idea-title"
            className="idea-form__input"
            placeholder="Ex: Neon Horizon Heist"
            value={formState.title}
            onChange={(event) => updateField('title', event.target.value)}
            required
          />
        </div>

        <div className="idea-form__field">
          <label className="idea-form__label" htmlFor="idea-summary">
            Concept summary
          </label>
          <textarea
            id="idea-summary"
            className="idea-form__textarea"
            rows={3}
            placeholder="Distill your hook in a few sentences."
            value={formState.summary}
            onChange={(event) => updateField('summary', event.target.value)}
            required
          />
        </div>

        <div className="idea-form__field">
          <label className="idea-form__label" htmlFor="idea-genre">
            Genre
          </label>
          <input
            id="idea-genre"
            className="idea-form__input"
            placeholder="Ex: Narrative Deckbuilder"
            value={formState.genre}
            onChange={(event) => updateField('genre', event.target.value)}
          />
        </div>

        <div className="idea-form__two-column">
          <div className="idea-form__field">
            <label className="idea-form__label" htmlFor="idea-difficulty">
              Complexity level
            </label>
            <select
              id="idea-difficulty"
              className="idea-form__select"
              value={formState.difficulty}
              onChange={(event) => updateField('difficulty', event.target.value as DifficultyLevel)}
            >
              {difficulties.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>

          <div className="idea-form__field">
            <label className="idea-form__label" htmlFor="idea-audience">
              Target audience
            </label>
            <input
              id="idea-audience"
              className="idea-form__input"
              placeholder="Ex: Narrative-driven solo players"
              value={formState.audience}
              onChange={(event) => updateField('audience', event.target.value)}
            />
          </div>
        </div>

        <div className="idea-form__field">
          <label className="idea-form__label" htmlFor="idea-gameplay">
            Core gameplay loop
          </label>
          <textarea
            id="idea-gameplay"
            className="idea-form__textarea"
            rows={4}
            placeholder="Walk through the player journey or primary loop."
            value={formState.gameplay}
            onChange={(event) => updateField('gameplay', event.target.value)}
            required
          />
        </div>

        <div className="idea-form__field">
          <label className="idea-form__label" htmlFor="idea-features">
            Unique mechanics or features
          </label>
          <textarea
            id="idea-features"
            className="idea-form__textarea"
            rows={3}
            placeholder="List each standout mechanic on a new line or separated by commas."
            value={formState.uniqueFeatures}
            onChange={(event) => updateField('uniqueFeatures', event.target.value)}
          />
        </div>

        <div className="idea-form__two-column">
          <div className="idea-form__field">
            <label className="idea-form__label" htmlFor="idea-art-style">
              Art direction
            </label>
            <input
              id="idea-art-style"
              className="idea-form__input"
              placeholder="Ex: Stylized low-poly bioluminescence"
              value={formState.artStyle}
              onChange={(event) => updateField('artStyle', event.target.value)}
            />
          </div>

          <div className="idea-form__field">
            <label className="idea-form__label" htmlFor="idea-platforms">
              Planned platforms
            </label>
            <input
              id="idea-platforms"
              className="idea-form__input"
              placeholder="Separate platforms with commas or new lines"
              value={formState.platforms}
              onChange={(event) => updateField('platforms', event.target.value)}
            />
          </div>
        </div>

        <div className="idea-form__two-column">
          <div className="idea-form__field">
            <label className="idea-form__label" htmlFor="idea-inspiration">
              Inspirations
            </label>
            <textarea
              id="idea-inspiration"
              className="idea-form__textarea"
              rows={2}
              placeholder="Add comparable games, films, or art references."
              value={formState.inspiration}
              onChange={(event) => updateField('inspiration', event.target.value)}
            />
          </div>

          <div className="idea-form__field">
            <label className="idea-form__label" htmlFor="idea-tags">
              Tags &amp; themes
            </label>
            <textarea
              id="idea-tags"
              className="idea-form__textarea"
              rows={2}
              placeholder="Use short tags like stealth, co-op, rhythm, etc."
              value={formState.tags}
              onChange={(event) => updateField('tags', event.target.value)}
            />
          </div>
        </div>

        {error && <p className="idea-form__error">{error}</p>}

        <div className="idea-form__actions">
          <button className="idea-form__reset" type="button" onClick={resetForm}>
            Clear form
          </button>
          <button className="idea-form__submit" type="submit" disabled={!isFormReady}>
            Publish concept
          </button>
        </div>
      </form>
    </section>
  );
}

export default IdeaForm;
