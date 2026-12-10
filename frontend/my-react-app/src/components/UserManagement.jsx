import { useEffect, useState } from "react";
import {
  createUser,
  deleteUser,
  getUsers,
  updateUser,
} from "../Services/service";

const initialForm = {
  name: "",
  email: "",
  role: "",
  status: "Active",
};

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [viewingUser, setViewingUser] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      const res = await getUsers();
      setUsers(res.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load users");
    }
  };

  useEffect(() => {
    getUsers()
      .then((res) => setUsers(res.data.data || []))
      .catch((err) =>
        setError(err.response?.data?.message || "Failed to load users")
      );
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      if (editingId) {
        const res = await updateUser(editingId, formData);
        setMessage(res.data.message || "User updated successfully");
        setEditingId(null);
      } else {
        const res = await createUser(formData);
        setMessage(res.data.message || "User created successfully");
      }
      setFormData(initialForm);
      await fetchUsers();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleEdit = (user) => {
    setMessage("");
    setError("");
    setEditingId(user._id);
    setFormData({
      name: user.name || "",
      email: user.email || "",
      role: user.role || "",
      status: user.status || "Active",
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(initialForm);
  };

  const handleDelete = async (id) => {
    setMessage("");
    setError("");
    try {
      const res = await deleteUser(id);
      setMessage(res.data.message || "User deleted successfully");
      if (editingId === id) {
        handleCancelEdit();
      }
      if (viewingUser?._id === id) {
        setViewingUser(null);
      }
      await fetchUsers();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete user");
    }
  };

  return (
    <div className="container">
      <h1>User Management</h1>

      {message && <p className="alert success">{message}</p>}
      {error && <p className="alert error">{error}</p>}

      <form className="user-form" onSubmit={handleSubmit}>
        <h2>{editingId ? "Edit User" : "Create User"}</h2>

        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="role">Role</label>
            <input
              id="role"
              type="text"
              name="role"
              value={formData.role}
              onChange={handleChange}
              placeholder="e.g. Admin, User"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn primary" >
            {editingId ? "Update User" : "Create User"}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn secondary"
              onClick={handleCancelEdit}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {viewingUser && (
        <div className="view-card">
          <div className="view-header">
            <h2>User Details</h2>
            <button
              type="button"
              className="btn secondary"
              onClick={() => setViewingUser(null)}
            >
              Close
            </button>
          </div>
          <p><strong>Name:</strong> {viewingUser.name}</p>
          <p><strong>Email:</strong> {viewingUser.email}</p>
          <p><strong>Role:</strong> {viewingUser.role}</p>
          <p><strong>Status:</strong> {viewingUser.status}</p>
        </div>
      )}

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-row">
                  No users found
                </td>
              </tr>
            ) : (
              users.map((user, index) => (
                <tr key={user._id}>
                  <td>{index + 1}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>{user.status}</td>
                  <td className="action-buttons">
                    <button
                      type="button"
                      className="btn view"
                      onClick={() => setViewingUser(user)}
                    >
                      View
                    </button>
                    <button
                      type="button"
                      className="btn edit"
                      onClick={() => handleEdit(user)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn delete"
                      onClick={() => handleDelete(user._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UserManagement;
