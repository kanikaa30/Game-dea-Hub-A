import { NavLink, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';

function App() {
  const linkClassName = ({ isActive }: { isActive: boolean }) =>
    `site-nav__link${isActive ? ' site-nav__link--active' : ''}`;

  return (
    <div className="page">
      <div className="site-shell">
        <header className="site-header">
          <p className="site-brand">Game Idea Hub</p>
          <nav className="site-nav" aria-label="Primary">
            <NavLink to="/" end className={linkClassName}>
              Discover
            </NavLink>
            <NavLink to="/profile" className={linkClassName}>
              Profile
            </NavLink>
          </nav>
        </header>

        <div className="site-view">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;
