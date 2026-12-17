function UserCard({ user }) {
  return (
    <section className="profile-card">
      <img
        src={user.avatar_url}
        alt={`${user.login}'s avatar`}
        className="avatar"
      />

      <h2>{user.name || user.login}</h2>
      <p className="username">@{user.login}</p>
      <p>{user.bio || "No bio available."}</p>

      <div className="stats">
        <span>👥 {user.followers} Followers</span>
        <span>📦 {user.public_repos} Repositories</span>
      </div>

      <a
        href={user.html_url}
        target="_blank"
        rel="noreferrer"
        className="button"
      >
        View GitHub Profile ↗
      </a>
    </section>
  );
}

export default UserCard;