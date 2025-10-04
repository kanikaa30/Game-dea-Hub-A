import { useMemo, useState } from 'react';
import Header from '../components/Header';
import IdeaFilters, { type FilterState } from '../components/IdeaFilters';
import IdeaForm from '../components/IdeaForm';
import IdeaCard from '../components/IdeaCard';
import IdeaStats from '../components/IdeaStats';
import { initialIdeas } from '../data/initialIdeas';
import type { DifficultyLevel, GameIdea } from '../types';

const difficulties: DifficultyLevel[] = ['Casual', 'Moderate', 'Hardcore'];

const uniqueSorted = (values: string[]) => Array.from(new Set(values)).sort((a, b) => a.localeCompare(b));

const defaultFilters: FilterState = {
  search: '',
  genre: 'All',
  difficulty: 'All',
  platform: 'All',
  tags: []
};

function HomePage() {
  const [ideas, setIdeas] = useState<GameIdea[]>(() => [...initialIdeas].sort((ideaA, ideaB) => {
    return new Date(ideaB.createdAt).getTime() - new Date(ideaA.createdAt).getTime();
  }));
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  const genres = useMemo(() => uniqueSorted(ideas.map((idea) => idea.genre)), [ideas]);
  const platforms = useMemo(() => uniqueSorted(ideas.flatMap((idea) => idea.platforms)), [ideas]);
  const tags = useMemo(() => uniqueSorted(ideas.flatMap((idea) => idea.tags)), [ideas]);

  const filteredIdeas = useMemo(() => {
    const normalizedSearch = filters.search.trim().toLowerCase();

    return ideas.filter((idea) => {
      const matchesSearch = normalizedSearch
        ? [idea.title, idea.summary, idea.gameplay, idea.uniqueFeatures.join(' ')].some((field) =>
            field.toLowerCase().includes(normalizedSearch)
          )
        : true;

      const matchesGenre = filters.genre === 'All' || idea.genre === filters.genre;
      const matchesDifficulty = filters.difficulty === 'All' || idea.difficulty === filters.difficulty;
      const matchesPlatform =
        filters.platform === 'All' || idea.platforms.some((platform) => platform === filters.platform);

      const lowerCaseTags = idea.tags.map((tag) => tag.toLowerCase());
      const matchesTags =
        filters.tags.length === 0 || filters.tags.every((tag) => lowerCaseTags.includes(tag.toLowerCase()));

      return matchesSearch && matchesGenre && matchesDifficulty && matchesPlatform && matchesTags;
    });
  }, [ideas, filters]);

  const handleCreateIdea = (idea: GameIdea) => {
    setIdeas((previous) =>
      [idea, ...previous].sort(
        (ideaA, ideaB) => new Date(ideaB.createdAt).getTime() - new Date(ideaA.createdAt).getTime()
      )
    );
    setFilters((current) => ({ ...current, search: '', tags: [] }));
  };

  return (
    <div className="home-page">
      <Header />
      <main className="content">
        <IdeaStats ideas={ideas} />
        <IdeaFilters
          filters={filters}
          genres={genres}
          difficulties={difficulties}
          platforms={platforms}
          tags={tags}
          onChange={setFilters}
        />

        <section className="idea-catalogue">
          <div className="idea-catalogue__header">
            <div>
              <h2 className="idea-catalogue__title">Idea stream</h2>
              <p className="idea-catalogue__description">
                Browse pitch-ready concepts. Filter by vibe, complexity, or platform to find your next prototype.
              </p>
            </div>
            <span className="idea-catalogue__count">{filteredIdeas.length} ideas</span>
          </div>

          {filteredIdeas.length === 0 ? (
            <div className="idea-catalogue__empty">
              <h3 className="idea-catalogue__empty-title">No matches yet</h3>
              <p className="idea-catalogue__empty-text">
                Try adjusting your filters or publish a fresh idea to kick things off.
              </p>
            </div>
          ) : (
            <div className="idea-grid">
              {filteredIdeas.map((idea) => (
                <IdeaCard key={idea.id} idea={idea} />
              ))}
            </div>
          )}
        </section>

        <IdeaForm difficulties={difficulties} onCreate={handleCreateIdea} />
      </main>
    </div>
  );
}

export default HomePage;
