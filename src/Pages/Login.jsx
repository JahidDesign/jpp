// File: src/pages/Login.jsx
import React, { useState, useContext } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import Swal from "sweetalert2";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { auth, provider } from "../firebase";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { AuthContext } from "../context/AuthContext";
import { Helmet } from "react-helmet-async";

const API_URL = "http://localhost:3000/customers";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const validateField = (name, value) => {
    let error = "";
    if (name === "email" && !/^\S+@\S+\.\S+$/.test(value)) {
      error = "Invalid email address.";
    }
    if (name === "password" && value.length < 6) {
      error = "Password must be at least 6 characters.";
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // -------- Backend Login ----------
  const loginUser = async (email, password) => {
    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Login failed");
    return data;
  };

  const googleLogin = async (uid, email, name, photo) => {
    const res = await fetch(`${API_URL}/google-login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ uid, email, name, photo }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Google login failed");
    return data;
  };

  // -------- Email/Password Login ----------
  const handleLogin = async (e) => {
    e.preventDefault();

    const emailError = validateField("email", formData.email);
    const passwordError = validateField("password", formData.password);
    if (emailError || passwordError) {
      Swal.fire("Validation Error", emailError || passwordError, "error");
      return;
    }

    setLoading(true);
    try {
      // Firebase Login
      await signInWithEmailAndPassword(auth, formData.email, formData.password);

      // Backend Login (get JWT)
      const loginData = await loginUser(formData.email, formData.password);

      // Save to context + localStorage
      login(loginData.user, loginData.token);

      Swal.fire("Welcome!", "Logged in successfully.", "success").then(() =>
        navigate("/")
      );
    } catch (err) {
      Swal.fire("Login Failed", err.message || "Check your credentials.", "error");
    } finally {
      setLoading(false);
    }
  };

  // -------- Google Login ----------
  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      if (!user.email) {
        Swal.fire("Google account has no email", "Use another account.", "error");
        return;
      }

      const loginData = await googleLogin(
        user.uid,
        user.email,
        user.displayName || "Google User",
        user.photoURL || ""
      );

      login(loginData.user, loginData.token);

      Swal.fire("Welcome!", "Signed in with Google!", "success").then(() =>
        navigate("/")
      );
    } catch (err) {
      Swal.fire("Google Sign-in Failed", err.message || "Try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-purple-400 via-blue-300 to-pink-300 justify-center items-center px-4">
      <Helmet>
        <title>Login | Smart Insurance</title>
      </Helmet>

      <div className="bg-white/80 p-8 rounded-3xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold text-center">Login</h2>

        <form onSubmit={handleLogin} className="space-y-4 mt-4">
          <div>
            <input
              name="email"
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border px-4 py-3 rounded-xl"
            />
          </div>

          <div className="relative">
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border px-4 py-3 rounded-xl pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-3 rounded-xl"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="text-center my-4">— or —</div>

        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full border py-3 rounded-xl flex items-center justify-center gap-3"
        >
          <FcGoogle size={22} /> Sign in with Google
        </button>

        <p className="text-center mt-6">
          Don't have an account?{" "}
          <NavLink to="/signup" className="text-purple-600 underline">
            Register
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default Login;
