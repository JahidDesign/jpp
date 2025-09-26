// File: src/pages/Customer.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const API_URL = "http://localhost:5000/customers"; // আপনার backend base url

const Customer = () => {
  const [users, setUsers] = useState([]);
  const [paginated, setPaginated] = useState([]);
  const [form, setForm] = useState({
    uid: "",
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "customer",
    status: "active",
  });

  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });

  // ✅ Fetch All Users
  const fetchUsers = async () => {
    try {
      const res = await axios.get(API_URL);
      setUsers(res.data.users || []);
    } catch (err) {
      console.error("Fetch users error:", err);
      Swal.fire("Error", "Internal server error while fetching users", "error");
    }
  };

  // ✅ Fetch Paginated Users
  const fetchPaginatedUsers = async (page = 1, limit = 5) => {
    try {
      const res = await axios.get(`${API_URL}/paginated?page=${page}&limit=${limit}`);
      setPaginated(res.data.users || []);
    } catch (err) {
      console.error("Paginated fetch error:", err);
      Swal.fire("Error", "Internal server error while fetching paginated users", "error");
    }
  };

  // ✅ Create User
  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(API_URL, form);
      Swal.fire("Success", res.data.message, "success");
      fetchUsers();
    } catch (err) {
      console.error("Create error:", err);
      Swal.fire("Error", err.response?.data?.error || "Error creating user", "error");
    }
  };

  // ✅ Login
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_URL}/login`, loginForm);
      Swal.fire("Success", res.data.message, "success");
      localStorage.setItem("token", res.data.token);
    } catch (err) {
      console.error("Login error:", err);
      Swal.fire("Error", err.response?.data?.error || "Error during login", "error");
    }
  };

  // ✅ Google Login (Dummy Call)
  const handleGoogleLogin = async () => {
    try {
      const res = await axios.post(`${API_URL}/google-login`, {
        uid: "google123",
        email: "google@example.com",
        name: "Google User",
        photo: "https://via.placeholder.com/150",
      });
      Swal.fire("Success", res.data.message, "success");
      localStorage.setItem("token", res.data.token);
    } catch (err) {
      console.error("Google login error:", err);
      Swal.fire("Error", "Internal server error during Google login", "error");
    }
  };

  // ✅ Delete User
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      Swal.fire("Deleted!", "User deleted successfully", "success");
      fetchUsers();
    } catch (err) {
      console.error("Delete error:", err);
      Swal.fire("Error", err.response?.data?.error || "Error deleting user", "error");
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchPaginatedUsers();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Customer Management</h1>

      {/* ✅ Create User */}
      <form onSubmit={handleCreate} className="space-y-2 mb-6">
        <input
          type="text"
          placeholder="UID"
          className="border p-2 w-full"
          value={form.uid}
          onChange={(e) => setForm({ ...form, uid: e.target.value })}
        />
        <input
          type="text"
          placeholder="Name"
          className="border p-2 w-full"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2">
          Create User
        </button>
      </form>

      {/* ✅ Login */}
      <form onSubmit={handleLogin} className="space-y-2 mb-6">
        <h2 className="font-semibold">Login</h2>
        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full"
          value={loginForm.email}
          onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full"
          value={loginForm.password}
          onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
        />
        <button type="submit" className="bg-green-600 text-white px-4 py-2">
          Login
        </button>
      </form>

      {/* ✅ Google Login */}
      <button onClick={handleGoogleLogin} className="bg-red-600 text-white px-4 py-2 mb-6">
        Google Login
      </button>

      {/* ✅ Show Users */}
      <h2 className="font-semibold mb-2">All Users</h2>
      <ul className="space-y-2">
        {users.map((u) => (
          <li key={u._id} className="border p-2 flex justify-between items-center">
            <span>{u.name} ({u.email})</span>
            <button
              onClick={() => handleDelete(u._id)}
              className="bg-red-500 text-white px-2 py-1"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {/* ✅ Paginated */}
      <h2 className="font-semibold mt-6 mb-2">Paginated Users</h2>
      <ul className="space-y-2">
        {paginated.map((u) => (
          <li key={u._id} className="border p-2">
            {u.name} - {u.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Customer;
