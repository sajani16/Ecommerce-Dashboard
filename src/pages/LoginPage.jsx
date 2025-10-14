import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../components/AuthContext";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../config/firebaseAuth";
import { toast } from "react-toastify";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(email, password);
    if (success) {
      toast.success("Login successful ");
      navigate("/");
    } else {
      toast.error("Invalid email or password ❌");
    }
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

       toast.success("Login successful ");
      navigate("/");
    } catch (error) {
      console.error("Google login error:", error.message);
      toast.error("Google sign-in failed");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-red-50">
      <form className="bg-white shadow-lg rounded-lg p-6 w-96 space-y-4">
        <h2 className="text-xl font-bold text-center text-red-600">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-600"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-600"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="button"
          onClick={handleSubmit}
          className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700"
        >
          Login
        </button>

        <button
          onClick={handleAuth}
          type="button"
          className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700"
        >
          Login with Google
        </button>
      </form>
    </div>
  );
}
