import { useState } from "react";
import { authApi } from "../api";

export default function AuthForm({ onAuthenticated }) {
  const [mode, setMode] = useState("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "register") {
        await authApi.register({ email, full_name: fullName, password, role });
        const loginData = await authApi.login({ email, password });
        onAuthenticated(loginData);
      } else {
        const loginData = await authApi.login({ email, password });
        onAuthenticated(loginData);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function fillDemo(demoRole) {
    setMode("login");
    setError("");
    if (demoRole === "admin") {
      setEmail("admin@ticketpulse.com");
      setPassword("AdminPass123");
    } else {
      setEmail("nimalsasi2005@gmail.com");
      setPassword("UserPass123");
    }
  }

  return (
    <div className="w-full max-w-md bg-[#12141D]/90 backdrop-blur-xl border border-slate-800/90 rounded-3xl p-7 shadow-2xl">
      <div className="flex gap-2 mb-5 bg-[#090A0F] p-1 rounded-xl border border-slate-800/80">
        <button
          type="button"
          onClick={() => setMode("login")}
          className={`flex-1 py-2 rounded-lg text-sm font-semibold transition ${
            mode === "login"
              ? "bg-rose-600 text-white shadow-sm"
              : "text-slate-400 hover:text-white"
          }`}
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => setMode("register")}
          className={`flex-1 py-2 rounded-lg text-sm font-semibold transition ${
            mode === "register"
              ? "bg-rose-600 text-white shadow-sm"
              : "text-slate-400 hover:text-white"
          }`}
        >
          Create Account
        </button>
      </div>

      {mode === "login" && (
        <div className="mb-4 flex items-center justify-between gap-2 text-xs bg-rose-500/5 border border-rose-500/20 rounded-xl px-3 py-2">
          <span className="text-slate-400">Quick fill:</span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => fillDemo("user")}
              className="px-2.5 py-1 rounded-lg bg-[#090A0F] hover:bg-slate-800 border border-slate-700 text-amber-300 font-medium transition"
            >
              Attendee
            </button>
            <button
              type="button"
              onClick={() => fillDemo("admin")}
              className="px-2.5 py-1 rounded-lg bg-[#090A0F] hover:bg-slate-800 border border-slate-700 text-amber-300 font-medium transition"
            >
              Organizer
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="mb-4 p-3 rounded-xl bg-rose-950/75 border border-rose-700/80 text-rose-200 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === "register" && (
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-slate-800 text-sm focus:outline-none focus:border-rose-500"
              placeholder="Nimal V"
            />
          </div>
        )}

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">
            Email Address
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-slate-800 text-sm focus:outline-none focus:border-rose-500"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">
            Password
          </label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-slate-800 text-sm focus:outline-none focus:border-rose-500"
            placeholder="••••••••"
          />
        </div>

        {mode === "register" && (
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">
              Account Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-slate-800 text-sm focus:outline-none focus:border-rose-500"
            >
              <option value="user">Attendee (User)</option>
              <option value="admin">Event Organizer (Admin)</option>
            </select>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold disabled:opacity-50 text-sm transition shadow-lg shadow-rose-600/20"
        >
          {loading
            ? "Connecting..."
            : mode === "login"
            ? "Sign In"
            : "Register & Continue"}
        </button>
      </form>
    </div>
  );
}
