import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Lock, Mail, Loader2, ArrowLeft, AlertCircle } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await axios.post(`${API}/auth/login`, { email, password });
      localStorage.setItem("admin_token", data.token);
      localStorage.setItem("admin_name", data.name);
      navigate("/admin");
    } catch (err) {
      const detail = err.response?.data?.detail;
      setError(typeof detail === "string" ? detail : "Login failed. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#1A3A3A] flex items-center justify-center px-4" data-testid="login-page">
      <div className="w-full max-w-sm">
        {/* Brand */}
        <div className="text-center mb-8">
          <h1 className="font-playfair text-3xl font-bold text-[#FDFBF7]">TORINO</h1>
          <p className="font-outfit text-[#D4AF37] text-xs tracking-[0.3em] uppercase">Social</p>
          <p className="font-outfit text-[#FDFBF7]/40 text-sm mt-4">Admin Panel Login</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="bg-white rounded-2xl p-6 shadow-2xl">
          {error && (
            <div className="flex items-center gap-2 bg-red-50 text-red-600 text-sm font-outfit px-3 py-2.5 rounded-lg mb-4" data-testid="login-error">
              <AlertCircle className="w-4 h-4 flex-shrink-0" /> {error}
            </div>
          )}

          <div className="mb-4">
            <label className="block text-xs font-outfit font-medium text-gray-500 mb-1.5">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="email" data-testid="login-email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@torino.com" required autoFocus
                className="w-full pl-10 pr-3 py-2.5 border rounded-lg text-sm font-outfit focus:border-[#D4AF37] focus:outline-none" />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-xs font-outfit font-medium text-gray-500 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="password" data-testid="login-password" value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password" required
                className="w-full pl-10 pr-3 py-2.5 border rounded-lg text-sm font-outfit focus:border-[#D4AF37] focus:outline-none" />
            </div>
          </div>

          <button type="submit" disabled={loading} data-testid="login-submit-btn"
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#1A3A3A] text-white text-sm font-outfit font-medium rounded-lg hover:bg-[#1A3A3A]/90 disabled:opacity-50">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
            Sign In
          </button>
        </form>

        <div className="text-center mt-4">
          <a href="/" className="inline-flex items-center gap-1.5 text-[#FDFBF7]/50 text-xs font-outfit hover:text-[#D4AF37] transition-colors" data-testid="login-back-link">
            <ArrowLeft className="w-3 h-3" /> Back to menu
          </a>
        </div>
      </div>
    </div>
  );
}
