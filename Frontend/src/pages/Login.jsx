import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ onAuthSuccess, switchToRegister }) {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      console.log("2. Sending fetch request to backend...");
      const res = await fetch(""https://my-social-app-backend-p30s.onrender.com/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();


      if (!res.ok) {
        throw new Error(data.message || data.error || "Login failed");
      }

      if (!data.token) {
        throw new Error(
          "Server responded with success, but no token was provided!",
        );
      }

     
      onAuthSuccess(data.token, data.user);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card">
      <h2>Login</h2>
      {error && <p className="error-msg">{error}</p>}
      <form onSubmit={handleSubmit} className="auth-form">
        <input
          type="email"
          name="email"
          placeholder="abc@example.com"
          value={formData.email}
          onChange={handleChange}
          required
          className="auth-input"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          className="auth-input"
        />
        <button type="submit" disabled={loading} className="auth-btn login-btn">
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
      <p className="switch-text">
        Don't have an account?{" "}
        <button type="button" onClick={switchToRegister} className="link-btn">
          Register
        </button>
      </p>
    </div>
  );
}
