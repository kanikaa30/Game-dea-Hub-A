interface FilterState {
  search: string;
  genre: string;
  difficulty: string;
  platform: string;
  tags: string[];
}

interface IdeaFiltersProps {
  filters: FilterState;
  genres: string[];
  difficulties: string[];
  platforms: string[];
  tags: string[];
  onChange: (nextFilters: FilterState) => void;
}

function IdeaFilters({ filters, genres, difficulties, platforms, tags, onChange }: IdeaFiltersProps) {
  const updateFilter = <Key extends keyof FilterState>(key: Key, value: FilterState[Key]) => {
    onChange({ ...filters, [key]: value });
  };

  const toggleTag = (tag: string) => {
    const isSelected = filters.tags.includes(tag);
    const nextTags = isSelected ? filters.tags.filter((item) => item !== tag) : [...filters.tags, tag];
    updateFilter('tags', nextTags);
  };

  return (
    <section className="filters">
      <div className="filters__field-group">
        <label className="filters__label" htmlFor="search">
          Search ideas
        </label>
        <input
          id="search"
          className="filters__input"
          type="search"
          placeholder="Search by title, summary, or mechanics"
          value={filters.search}
          onChange={(event) => updateFilter('search', event.target.value)}
        />
      </div>

      <div className="filters__grid">
        <div className="filters__field">
          <label className="filters__label" htmlFor="genre">
            Genre
          </label>
          <select
            id="genre"
            className="filters__select"
            value={filters.genre}
            onChange={(event) => updateFilter('genre', event.target.value)}
          >
            <option value="All">All genres</option>
            {genres.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </div>

        <div className="filters__field">
          <label className="filters__label" htmlFor="difficulty">
            Complexity
          </label>
          <select
            id="difficulty"
            className="filters__select"
            value={filters.difficulty}
            onChange={(event) => updateFilter('difficulty', event.target.value)}
          >
            <option value="All">All levels</option>
            {difficulties.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>

        <div className="filters__field">
          <label className="filters__label" htmlFor="platform">
            Platform focus
          </label>
          <select
            id="platform"
            className="filters__select"
            value={filters.platform}
            onChange={(event) => updateFilter('platform', event.target.value)}
          >
            <option value="All">Any platform</option>
            {platforms.map((platform) => (
              <option key={platform} value={platform}>
                {platform}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="filters__tag-panel">
        <span className="filters__label">Highlights</span>
        <div className="filters__tags">
          {tags.map((tag) => {
            const isSelected = filters.tags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                className={`filters__tag ${isSelected ? 'filters__tag--active' : ''}`}
                onClick={() => toggleTag(tag)}
                aria-pressed={isSelected}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export type { FilterState };
export default IdeaFilters;
