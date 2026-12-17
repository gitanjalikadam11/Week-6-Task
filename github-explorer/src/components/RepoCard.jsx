function RepoCard({ repo }) {
  return (
    <article className="repo-card">
      <h3>
        <a
          href={repo.html_url}
          target="_blank"
          rel="noreferrer"
        >
          {repo.name}
        </a>
      </h3>

      <p>{repo.description || "No description available."}</p>

      <div className="repo-meta">
        <span>● {repo.language || "Other"}</span>
        <span>⭐ {repo.stargazers_count}</span>
        <span>⑂ {repo.forks_count}</span>
      </div>
    </article>
  );
}

export default RepoCard;