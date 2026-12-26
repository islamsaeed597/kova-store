import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { loginSuccess, registerUser } from "../store/slices/authSlice";
import loginImg from "../assets/login.webp";
import registerImg from "../assets/register.webp";

export const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const users = useSelector((state) => state.auth.users);

  const [email, setEmail] = useState("alex@kova26.example");
  const [password, setPassword] = useState("••••••••");

  const handleSubmit = (e) => {
    e.preventDefault();
    const existing = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    const user = existing || {
      id: `usr-${Date.now()}`,
      name: email.split("@")[0],
      email,
      role: "customer",
      joinedAt: new Date().toISOString().slice(0, 10),
    };
    dispatch(loginSuccess(user));
    toast.success(`Welcome back, ${user.name}.`);
    navigate("/profile");
  };

  const loginDemo = (role) => {
    const target = users.find((u) => u.role === role) || users[0];
    dispatch(loginSuccess(target));
    toast.success(`Signed in as ${target.name} (${target.role}).`);
    navigate(role === "admin" ? "/admin" : "/profile");
  };

  return (
    <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-120px)]">
      <div className="lg:col-span-6 px-6 sm:px-12 lg:px-20 py-14 flex flex-col justify-center">
        <div className="max-w-md w-full mx-auto space-y-8">
          <div>
            <div className="font-mono-num text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
              Client Access
            </div>
            <h1 className="font-display text-4xl sm:text-5xl mt-1">Sign In</h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg)] border border-[var(--border)] focus:outline-none focus:border-[var(--ink)]"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg)] border border-[var(--border)] focus:outline-none focus:border-[var(--ink)]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.18em] font-medium hover:opacity-90 cursor-pointer"
            >
              Sign In
            </button>
          </form>

          {/* 1-Click Demo Access */}
          <div className="pt-6 border-t border-[var(--border)] space-y-2.5">
            <div className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
              Instant Portfolio Demo Access
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => loginDemo("customer")}
                className="py-2.5 border border-[var(--border)] text-xs uppercase tracking-wider hover:border-[var(--ink)] cursor-pointer"
              >
                Demo Client
              </button>
              <button
                type="button"
                onClick={() => loginDemo("admin")}
                className="py-2.5 border border-[var(--border)] text-xs uppercase tracking-wider hover:border-[var(--ink)] cursor-pointer"
              >
                Demo Admin
              </button>
            </div>
          </div>

          <p className="text-xs text-[var(--muted)]">
            New to KOVA / 26?{" "}
            <Link
              to="/register"
              className="text-[var(--ink)] underline underline-offset-4"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>

      <div className="hidden lg:block lg:col-span-6 border-l border-[var(--border)] bg-[var(--surface)] overflow-hidden">
        <img
          src={loginImg}
          alt="KOVA Atelier Editorial"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export const RegisterPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(registerUser({ name, email }));
    toast.success("Account created.");
    navigate("/profile");
  };

  return (
    <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-120px)]">
      <div className="lg:col-span-6 px-6 sm:px-12 lg:px-20 py-14 flex flex-col justify-center">
        <div className="max-w-md w-full mx-auto space-y-8">
          <div>
            <div className="font-mono-num text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
              Private Registry
            </div>
            <h1 className="font-display text-4xl sm:text-5xl mt-1">
              Create Account
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jordan Blake"
                className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg)] border border-[var(--border)] focus:outline-none focus:border-[var(--ink)]"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jordan@example.com"
                className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg)] border border-[var(--border)] focus:outline-none focus:border-[var(--ink)]"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg)] border border-[var(--border)] focus:outline-none focus:border-[var(--ink)]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.18em] font-medium hover:opacity-90 cursor-pointer"
            >
              Register
            </button>
          </form>

          <p className="text-xs text-[var(--muted)]">
            Already registered?{" "}
            <Link
              to="/login"
              className="text-[var(--ink)] underline underline-offset-4"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>

      <div className="hidden lg:block lg:col-span-6 border-l border-[var(--border)] bg-[var(--surface)] overflow-hidden">
        <img
          src={registerImg}
          alt="KOVA Atelier Registry"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};
