// File: src/context/AuthContext.jsx
import { createContext, useEffect, useState, useContext } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";
import { auth, provider, db } from "../firebase/firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";
import axios from "axios";

// ================== Create Context ==================
export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("token") || null);
  const [loading, setLoading] = useState(true);

  // ========== Save User to Firestore ==========
  const saveUserToDB = async (firebaseUser, role = "customer") => {
    try {
      const userRef = doc(db, "users", firebaseUser.uid);
      const docSnap = await getDoc(userRef);

      if (!docSnap.exists()) {
        await setDoc(userRef, {
          uid: firebaseUser.uid,
          name: firebaseUser.displayName || "Anonymous",
          email: firebaseUser.email,
          photoURL:
            firebaseUser.photoURL || "https://i.ibb.co/4pDNDk1/avatar.png",
          role,
          createdAt: new Date(),
        });
      }
    } catch (err) {
      console.error("Firestore save error:", err);
    }
  };

  // ========== Get JWT Token from Backend ==========
  const fetchJWT = async (email) => {
    try {
      const res = await axios.post("http://localhost:3000/jwt", { email }); // backend route
      const jwtToken = res.data.token;
      setToken(jwtToken);
      localStorage.setItem("token", jwtToken);
    } catch (err) {
      console.error("JWT fetch error:", err);
    }
  };

  // ========== Email/Password Registration ==========
  const registerUser = async (email, password, name) => {
    setLoading(true);
    const result = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(result.user, { displayName: name });
    await saveUserToDB(result.user, "customer");
    await fetchJWT(result.user.email); // Get JWT after signup
    return result;
  };

  // ========== Google Sign In ==========
  const signInWithGoogle = async () => {
    setLoading(true);
    const result = await signInWithPopup(auth, provider);
    await saveUserToDB(result.user, "customer");
    await fetchJWT(result.user.email); // Get JWT after Google login
    return result;
  };

  // ========== Update Profile ==========
  const updateUserProfile = (profile) => {
    if (auth.currentUser) {
      return updateProfile(auth.currentUser, profile);
    }
    return Promise.reject("No user logged in");
  };

  // ========== Logout ==========
  const logout = () => {
    setLoading(true);
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    return signOut(auth);
  };

  // ========== Track Auth State ==========
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        const userRef = doc(db, "users", currentUser.uid);
        const docSnap = await getDoc(userRef);

        let role = "customer";
        if (docSnap.exists()) {
          role = docSnap.data().role;
        }

        const userData = { ...currentUser, role };
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));

        // get fresh JWT
        await fetchJWT(currentUser.email);
      } else {
        setUser(null);
        setToken(null);
        localStorage.removeItem("user");
        localStorage.removeItem("token");
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // ========== Context Data ==========
  const authInfo = {
    user,
    token,
    loading,
    registerUser,
    updateUserProfile,
    signInWithGoogle,
    logout,
  };

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;

// Custom Hook
export const useAuth = () => useContext(AuthContext);
