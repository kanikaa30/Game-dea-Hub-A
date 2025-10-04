import { useMemo } from 'react';
import type { GameIdea } from '../types';

interface IdeaStatsProps {
  ideas: GameIdea[];
}

const countOccurrences = (values: string[]) => {
  return values.reduce<Record<string, number>>((accumulator, value) => {
    accumulator[value] = (accumulator[value] ?? 0) + 1;
    return accumulator;
  }, {});
};

const sortEntries = (entries: [string, number][]) =>
  entries.sort(([, countA], [, countB]) => countB - countA || entries.findIndex(([label]) => label === entries[0][0]));

function IdeaStats({ ideas }: IdeaStatsProps) {
  const { totalIdeas, trendingGenres, freshIdeas, popularTags } = useMemo(() => {
    const total = ideas.length;
    const genreCounts = countOccurrences(ideas.map((idea) => idea.genre));
    const tagCounts = countOccurrences(ideas.flatMap((idea) => idea.tags));
    const genresSorted = Object.entries(genreCounts).sort(([, countA], [, countB]) => countB - countA);
    const tagsSorted = Object.entries(tagCounts).sort(([, countA], [, countB]) => countB - countA);
    const newIdeas = ideas.filter((idea) => {
      const created = new Date(idea.createdAt).getTime();
      const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
      return created >= sevenDaysAgo;
    }).length;

    return {
      totalIdeas: total,
      trendingGenres: genresSorted.slice(0, 3),
      freshIdeas: newIdeas,
      popularTags: tagsSorted.slice(0, 4)
    };
  }, [ideas]);

  return (
    <section className="idea-stats">
      <div className="idea-stats__card">
        <p className="idea-stats__label">Ideas curated</p>
        <p className="idea-stats__value">{totalIdeas}</p>
        <span className="idea-stats__hint">Keep the submissions flowing.</span>
      </div>

      <div className="idea-stats__card">
        <p className="idea-stats__label">Fresh this week</p>
        <p className="idea-stats__value">{freshIdeas}</p>
        <span className="idea-stats__hint">Celebrate new concepts every sprint.</span>
      </div>

      <div className="idea-stats__card">
        <p className="idea-stats__label">Trending genres</p>
        <ul className="idea-stats__list">
          {trendingGenres.length > 0 ? (
            trendingGenres.map(([genre, count]) => (
              <li key={genre}>
                <span>{genre}</span>
                <span className="idea-stats__count">{count}</span>
              </li>
            ))
          ) : (
            <li>No genres ranked yet.</li>
          )}
        </ul>
      </div>

      <div className="idea-stats__card">
        <p className="idea-stats__label">Popular tags</p>
        <div className="idea-stats__tags">
          {popularTags.length > 0 ? (
            popularTags.map(([tag, count]) => (
              <span key={tag} className="idea-stats__chip">
                #{tag} · {count}
              </span>
            ))
          ) : (
            <span className="idea-stats__hint">Tag ideas to surface themes.</span>
          )}
        </div>
      </div>
    </section>
  );
}

export default IdeaStats;
