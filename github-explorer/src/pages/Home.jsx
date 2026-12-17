import { useState } from "react";
import useGitHub from "../hooks/useGitHub";
import UserCard from "../components/UserCard";
import RepoCard from "../components/RepoCard";

function Home() {
  const [username, setUsername] = useState("");
  const { user, repos, loading, error, searchUser } = useGitHub();

  function handleSubmit(event) {
    event.preventDefault();
    searchUser(username);
  }

  return (
    <main className="home">
      <section className="hero">
        <p className="eyebrow">DEVELOPER DISCOVERY</p>
        <h1>Explore the world of GitHub.</h1>
        <p className="subtitle">
          Discover developers, projects, and open-source work.
        </p>

        <form onSubmit={handleSubmit} className="search-form">
          <span>⌕</span>
          <input
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="Enter GitHub username..."
            aria-label="GitHub username"
          />
          <button disabled={loading}>
            {loading ? "Searching..." : "Explore"}
          </button>
        </form>

        <p className="hint">
          Try searching for <button className="text-button" onClick={() => {
            setUsername("octocat");
            searchUser("octocat");
          }}>octocat</button>
        </p>
      </section>

      {error && <p className="error">{error}</p>}

      {user && (
        <section className="results">
          <h2>Developer Profile</h2>
          <UserCard user={user} />

          <div className="section-heading">
            <h2>Repositories</h2>
            <span>{repos.length} shown</span>
          </div>

          <div className="repo-grid">
            {repos.map((repo) => (
              <RepoCard key={repo.id} repo={repo} />
            ))}
          </div>

          {repos.length === 0 && (
            <p>This user has no public repositories.</p>
          )}
        </section>
      )}
    </main>
  );
}

export default Home;