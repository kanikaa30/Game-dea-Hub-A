function Header() {
  return (
    <header className="hero">
      <div className="hero__content">
        <p className="hero__eyebrow">Game Idea Hub</p>
        <h1 className="hero__title">Launch bold game concepts with a thriving creative crew.</h1>
        <p className="hero__statement">
          Welcome to the Contributor Celebration Hub – where every milestone, big or small, gets the recognition it
          deserves!
        </p>
        <p className="hero__subtitle">
          Curate, refine, and share playable visions. Discover emerging genres, collaborate on prototypes, and give your
          imagination a home.
        </p>
      </div>
      <div className="hero__spotlight">
        <div className="hero__glow" />
        <div className="hero__card">
          <p className="hero__card-label">This week&apos;s buzz</p>
          <p className="hero__card-title">Cooperative audio adventures are trending up 18%.</p>
          <p className="hero__card-meta">Keep refining mechanics that make players lean in and listen.</p>
        </div>
      </div>
    </header>
  );
}

export default Header;
