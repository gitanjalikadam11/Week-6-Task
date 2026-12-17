/*
function Home() {
  return (
    <div className="page">
      <h1>Home Page</h1>
      <p>Welcome to my React website!</p>
    </div>
  );
}

export default Home;
*/


// Using useNavigate()

import { useNavigate } from "react-router";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <h1>Home Page</h1>
      <p>Welcome to my React website!</p>

      <button onClick={() => navigate("/users")}>
        View Users
      </button>
    </div>
  );
}

export default Home;