// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect, useContext } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ---------------- Helper ----------------
  const assignRole = (email) => (email === "jahidhasan.en@gmail.com" ? "admin" : "customer");

  // ---------------- Firebase Auth Listener ----------------
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const token = await firebaseUser.getIdToken();
          const userData = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName,
            photoURL: firebaseUser.photoURL,
          };
          const userWithRole = { ...userData, token, role: assignRole(firebaseUser.email) };
          setUser(userWithRole);
          localStorage.setItem("user", JSON.stringify(userWithRole));
          localStorage.setItem("token", token);
        } catch (err) {
          console.error("Error fetching Firebase token:", err);
        }
      } else {
        setUser(null);
        localStorage.removeItem("user");
        localStorage.removeItem("token");
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // ---------------- Manual Login ----------------
  const login = (userData, token) => {
    const userWithRole = { ...userData, token, role: assignRole(userData.email) };
    setUser(userWithRole);
    localStorage.setItem("user", JSON.stringify(userWithRole));
    localStorage.setItem("token", token);
  };

  // ---------------- Logout ----------------
  const logout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error("Firebase signOut error:", err);
    }
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

// ---------------- Hook ----------------
export const useAuth = () => useContext(AuthContext);
