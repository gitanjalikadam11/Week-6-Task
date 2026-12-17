// Using Link


import { Link } from "react-router";

function Users() {
  const users = [
    { id: 1, name: "Gitanjali" },
    { id: 2, name: "Priya" },
    { id: 3, name: "Ram" },
  ];

  return (
    <div className="page">
      <h1>Users List</h1>

      {users.map((user) => (
        <p key={user.id}>
          <Link to={`/users/${user.id}`}>
            {user.name}
          </Link>
        </p>
      ))}
    </div>
  );
}

export default Users;