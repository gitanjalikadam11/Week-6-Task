import { useState } from "react";

function useGitHub() {
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function searchUser(username) {
    if (!username.trim()) {
      setError("Please enter a GitHub username.");
      return;
    }

    setLoading(true);
    setError("");
    setUser(null);
    setRepos([]);

    try {
      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username.trim())}`
      );

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("GitHub user not found.");
        }
        if (response.status === 403) {
          throw new Error("API rate limit reached. Try again later.");
        }
        throw new Error("Unable to fetch GitHub user.");
      }

      const userData = await response.json();

      const reposResponse = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username.trim())}/repos?sort=updated&per_page=100`
      );

      if (!reposResponse.ok) {
        throw new Error("Unable to fetch repositories.");
      }

      const reposData = await reposResponse.json();

      setUser(userData);
      setRepos(reposData);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return { user, repos, loading, error, searchUser };
}

export default useGitHub;