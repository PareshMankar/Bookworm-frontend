import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function Register() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    admin: false,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setUser({ ...user, [name]: type === "checkbox" ? checked : value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/auth/register", {
        ...user,
        email: user.email.toLowerCase(),
      });

      alert("Registration successful");
      navigate("/login");
    } catch {
      alert("User already exists");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] flex items-center justify-center px-6">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 bg-white rounded-3xl shadow-xl overflow-hidden">

        {/* ================= LEFT : REGISTER FORM ================= */}
        <div className="p-10 flex flex-col justify-center">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Create Account 🚀
          </h1>
          <p className="text-slate-500 mb-8">
            Join Bookworm Digital Sanctuary
          </p>

          <form onSubmit={handleRegister}>
            <input
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              className="w-full mb-4 px-4 py-3 border rounded-[25px] focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />

            <div className="flex gap-3 mb-4">
              <input
                name="email"
                type="email"
                placeholder="Email"
                onChange={handleChange}
                className="w-full px-4 py-3 border rounded-[25px] focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
              <input
                name="phone"
                placeholder="Phone"
                onChange={handleChange}
                className="w-full px-4 py-3 border rounded-[25px] focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>

            <input
              name="address"
              placeholder="Address"
              onChange={handleChange}
              className="w-full mb-4 px-4 py-3 border rounded-[25px] focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              onChange={handleChange}
              className="w-full mb-4 px-4 py-3 border rounded-[25px] focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />

            <label className="flex items-center gap-2 mb-6 text-sm text-slate-600">
              <input
                type="checkbox"
                name="admin"
                onChange={handleChange}
              />
              Register as Admin
            </label>

            <button
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 transition text-white py-3 rounded-[25px] font-semibold disabled:opacity-60"
            >
              {loading ? "Creating account..." : "Register"}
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
            className="w-full border hover:bg-slate-50 transition py-3 rounded-[25px] font-medium flex items-center justify-center gap-2"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="w-5 h-5"
            />
            Continue with Google
          </button>

          <p className="text-center text-sm text-slate-500 mt-6">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-indigo-600 font-semibold cursor-pointer hover:underline"
            >
              Login
            </span>
          </p>
        </div>

        {/* ================= RIGHT : ILLUSTRATION ================= */}
        <div className="hidden md:flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 p-10">
          <img
            src="/auth-illustration.png"
            alt="Register illustration"
            className="max-w-sm"
          />
        </div>
      </div>
    </div>
  );
}
