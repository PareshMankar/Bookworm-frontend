import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

// ✅ JWT ROLE EXTRACTOR (SAFE)
const getRoleFromToken = (token) => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.role; // ROLE_ADMIN | ROLE_USER
  } catch {
    return null;
  }
};

export default function Login({ setIsLoggedIn, setUser }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/auth/login", {
        email: email.trim().toLowerCase(),
        password: password.trim(),
      });

      // ✅ NORMAL LOGIN STORAGE
      sessionStorage.setItem("token", res.data.token);
      sessionStorage.setItem("authType", "NORMAL");
      sessionStorage.setItem(
        "user",
        JSON.stringify({ userId: res.data.userId })
      );

      setIsLoggedIn(true);
      setUser({ userId: res.data.userId });

      // ✅ ROLE BASED REDIRECT (FIXED PATHS)
      const role = getRoleFromToken(res.data.token);

      if (role === "ROLE_ADMIN") {
        navigate("/admin/dashboard");   // ✅ ADMIN
      } else {
        navigate("/");                  // ✅ NORMAL USER → HomeView
      }
    } catch (err) {
      alert("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] flex items-center justify-center px-6">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 bg-white rounded-3xl shadow-xl overflow-hidden">

        {/* LEFT */}
        <div className="p-10 flex flex-col justify-center">
          <h1 className="text-3xl font-bold mb-2">Welcome Back 👋</h1>
          <p className="text-slate-500 mb-8">
            Login to your Bookworm account
          </p>

          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              className="w-full mb-4 px-4 py-3 border rounded-[25px]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full mb-6 px-4 py-3 border rounded-[25px]"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              disabled={loading}
              className="w-full bg-indigo-600 text-white py-3 rounded-[25px]"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {/* OR */}
          <div className="my-6 flex items-center gap-3">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-slate-400 text-sm">OR</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          {/* GOOGLE SSO */}
          <button
            type="button"
            onClick={() =>
              (window.location.href =
                "http://localhost:8080/oauth2/authorization/google")
            }
            className="w-full border py-3 rounded-[25px] flex items-center justify-center gap-2"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              className="w-5 h-5"
            />
            Continue with Google
          </button>

          <p className="text-sm text-center mt-6">
            Don't have an account?{" "}
            <span
              onClick={() => navigate("/register")}
              className="text-indigo-600 cursor-pointer"
            >
              Create account
            </span>
          </p>
        </div>

        {/* RIGHT */}
        <div className="hidden md:flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 p-10">
          <img src="/auth-illustration.png" className="max-w-sm" />
        </div>
      </div>
    </div>
  );
}
