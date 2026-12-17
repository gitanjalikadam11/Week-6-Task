// Using useParams()

import { useParams, Link } from "react-router";

function UserDetails() {
  const { id } = useParams();

  return (
    <div className="page">
      <h1>User Details</h1>
      <p>User ID: {id}</p>

      <Link to="/users">Back to Users</Link>
    </div>
  );
}

export default UserDetails;