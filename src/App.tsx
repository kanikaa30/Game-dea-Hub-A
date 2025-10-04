import { useState } from 'react';

interface GameIdea {
  id: string;
  title: string;
  summary: string;
  genre: string;
  complexity: 'Casual' | 'Moderate' | 'Hardcore';
  inspiration: string;
}

const initialIdeas: GameIdea[] = [];

function App() {
  const [ideas] = useState(initialIdeas);

  return (
    <div>
      <h1>Game Idea Hub</h1>
      <p>Bring your dream game concepts to life.</p>
      <ul>
        {ideas.map((idea) => (
          <li key={idea.id}>{idea.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
