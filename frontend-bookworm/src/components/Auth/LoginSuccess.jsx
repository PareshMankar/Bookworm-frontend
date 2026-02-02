import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

// ✅ SAME JWT ROLE EXTRACTOR
const getRoleFromToken = (token) => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.role;
  } catch {
    return null;
  }
};

export default function LoginSuccess({ setIsLoggedIn, setUser }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  useEffect(() => {
    const token = params.get("token");
    const userId = params.get("userId");

    if (!token) {
      navigate("/login");
      return;
    }

    // ✅ SSO LOGIN STORAGE
    sessionStorage.setItem("token", token);
    sessionStorage.setItem("authType", "SSO");
    sessionStorage.setItem("user", JSON.stringify({ userId: Number(userId) }));

    setIsLoggedIn(true);
    setUser({ userId: Number(userId) });

    // ✅ ROLE BASED REDIRECT
    const role = getRoleFromToken(token);

    if (role === "ROLE_ADMIN") {
      navigate("/admin/dashboard");
    } else {
      navigate("/user/dashboard");
    }
  }, []);

  return null;
}
