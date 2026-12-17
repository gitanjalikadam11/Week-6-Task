import { useParams } from "react-router-dom";

function RepoDetails() {
  const { username, repoName } = useParams();

  return (
    <main>
      <h1>{repoName}</h1>
      <p>Repository owner: {username}</p>
    </main>
  );
}

export default RepoDetails;