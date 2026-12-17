import { useEffect, useState } from "react";

const API_URL = "http://localhost:3000/users";

function CrudApp() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // READ: Fetch users
  async function fetchUsers() {
    try {
      setError("");
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Could not fetch users");
      }

      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  // CREATE and UPDATE
  async function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      setError("Please enter both name and email.");
      return;
    }

    const userData = {
      name: name.trim(),
      email: email.trim(),
    };

    try {
      setError("");

      const response = await fetch(
        editId ? `${API_URL}/${editId}` : API_URL,
        {
          method: editId ? "PATCH" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(userData),
        }
      );

      if (!response.ok) {
        throw new Error("Could not save user");
      }

      setName("");
      setEmail("");
      setEditId(null);
      await fetchUsers();
    } catch (err) {
      setError(err.message);
    }
  }

  // Load user details into the form
  function handleEdit(user) {
    setName(user.name);
    setEmail(user.email);
    setEditId(user.id);
  }

  // DELETE
  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this user?")) {
      return;
    }

    try {
      setError("");

      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Could not delete user");
      }

      await fetchUsers();
    } catch (err) {
      setError(err.message);
    }
  }

  function cancelEdit() {
    setName("");
    setEmail("");
    setEditId(null);
    setError("");
  }

  if (loading) return <p>Loading users...</p>;

  return (
    <div className="crud-container">
      <h1>React CRUD App</h1>

      <form onSubmit={handleSubmit} className="user-form">
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">
          {editId ? "Update User" : "Add User"}
        </button>

        {editId && (
          <button type="button" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </form>

      {error && <p className="error">{error}</p>}

      <h2>User List</h2>

      {users.length === 0 ? (
        <p>No users found. Add your first user!</p>
      ) : (
        users.map((user) => (
          <div className="user-card" key={user.id}>
            <div>
              <h3>{user.name}</h3>
              <p>{user.email}</p>
            </div>

            <div className="actions">
              <button onClick={() => handleEdit(user)}>
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => handleDelete(user.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default CrudApp;
