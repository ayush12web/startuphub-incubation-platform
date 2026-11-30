
import { useState } from "react";
import "./App.css";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";

function Brand({ light = false }) {
  return (
    <div className={`brand ${light ? "brand-light" : ""}`}>
      <span className="brand-mark">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M14 5c3.5-3.5 6.8-2.8 6.8-2.8S21.5 5.5 18 9l-5 5-5-5 6-4Z" />
          <path d="m9 8-4 1-2 3 5 1M17 10l-1 6-3 2-1-5" />
          <path d="M7 17c-1.5.3-2.7 1.5-3 3 1.5-.3 2.7-1.5 3-3Z" />
        </svg>
      </span>
      <span>Startup<span>Hub</span></span>
    </div>
  );
}

function Icon({ name, size = 18 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const icons = {
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" /><circle cx="12" cy="12" r="2.5" /></>,
    shield: <><path d="M12 2 4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5z" /><path d="m9 12 2 2 4-4" /></>,
    spark: <><path d="m12 3 1.4 4.6L18 9l-4.6 1.4L12 15l-1.4-4.6L6 9l4.6-.4z" /><path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7z" /></>,
    trend: <><path d="m3 17 6-6 4 4 8-9M15 6h6v6" /></>,
    arrow: <path d="m9 18 6-6-6-6" />,
  };

  return <svg {...common} aria-hidden="true">{icons[name]}</svg>;
}

function AuthInput({ icon, label, placeholder, type = "text", value, onChange, showPassword, togglePassword }) {
  return (
    <div className="form-field">
      <label>{label}</label>
      <div className="input-icon">
        <Icon name={icon} />
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required
        />
        {togglePassword && (
          <button type="button" className="password-toggle" onClick={togglePassword}>
            <Icon name="eye" />
          </button>
        )}
      </div>
    </div>
  );
}

function Login({ onSignup, onForgot, onLogin }) {
  const [role, setRole] = useState("student");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("demo@startuphub.edu");
  const [password, setPassword] = useState("startuphub");
  const [remember, setRemember] = useState(true);

  function handleSubmit(e) {
    e.preventDefault();
    onLogin(role);
  }

  return (
    <div className="auth-form">
      <div className="auth-heading">
        <span className="eyebrow">Welcome to StartupHub</span>
        <h2>Sign in to your workspace</h2>
        <p>Continue your entrepreneurial journey.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label>Sign in as</label>
          <div className="role-tabs">
            {["student", "admin", "mentor"].map((item) => (
              <button
                type="button"
                key={item}
                className={role === item ? "active" : ""}
                onClick={() => setRole(item)}
              >
                <Icon name={item === "student" ? "user" : item === "admin" ? "shield" : "spark"} />
                {item === "admin" ? "Administrator" : item[0].toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <AuthInput
          icon="mail"
          label="College email address"
          placeholder="name@college.edu"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <AuthInput
          icon="lock"
          label="Password"
          placeholder="Enter your password"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          togglePassword={() => setShowPassword(!showPassword)}
        />

        <div className="remember">
          <label>
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            Remember me
          </label>
          <button type="button" onClick={onForgot}>Forgot password?</button>
        </div>

        <button className="primary-btn full" type="submit">
          Sign in securely <Icon name="arrow" />
        </button>
      </form>

      <div className="divider"><span>or continue with</span></div>

      <button className="outline-btn full" type="button">
        <span className="google">G</span> College single sign-on
      </button>

      <p className="auth-switch">
        New student founder?{" "}
        <button type="button" onClick={onSignup}>Create an account</button>
      </p>
    </div>
  );
}

function Signup({ onLogin }) {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accepted, setAccepted] = useState(true);

  function handleSubmit(e) {
    e.preventDefault();
    alert("Your signup form has been completed. Account creation will be connected later.");
  }

  return (
    <div className="auth-form">
      <div className="auth-heading">
        <span className="eyebrow">Welcome to StartupHub</span>
        <h2>Create your account</h2>
        <p>Join your college startup ecosystem.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <AuthInput
          icon="user"
          label="Full name"
          placeholder="Enter your full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <AuthInput
          icon="mail"
          label="College email address"
          placeholder="name@college.edu"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <AuthInput
          icon="lock"
          label="Password"
          placeholder="At least 8 characters"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          togglePassword={() => setShowPassword(!showPassword)}
        />

        <div className="terms">
          <label>
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
              required
            />
            I agree to the Terms of Service and Privacy Policy
          </label>
        </div>

        <button className="primary-btn full" type="submit" disabled={!accepted}>
          Create student account <Icon name="arrow" />
        </button>
      </form>

      <div className="divider"><span>or continue with</span></div>

      <button className="outline-btn full" type="button">
        <span className="google">G</span> College single sign-on
      </button>

      <p className="auth-switch">
        Already have an account?{" "}
        <button type="button" onClick={onLogin}>Sign in</button>
      </p>
    </div>
  );
}

function ForgotPassword({ onLogin }) {
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    alert("Password reset link functionality will be connected later.");
  }

  return (
    <div className="auth-form">
      <button className="back-link" type="button" onClick={onLogin}>
        ← Back to login
      </button>
      <span className="auth-form-icon"><Icon name="mail" size={25} /></span>
      <h2>Reset your password</h2>
      <p>Enter your college email and we'll send you a secure reset link.</p>

      <form onSubmit={handleSubmit}>
        <AuthInput
          icon="mail"
          label="College email address"
          placeholder="name@college.edu"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="primary-btn full" type="submit">
          Send reset link <Icon name="arrow" />
        </button>
      </form>
    </div>
  );
}

function AuthStory() {
  return (
    <section className="auth-story">
      <Brand light />

      <div className="auth-copy">
        <span className="eyebrow light">
          <Icon name="spark" size={14} /> College innovation ecosystem
        </span>

        <h1>
          Ideas Today.
          <br />
          <em>Startups Tomorrow.</em>
        </h1>

        <p>
          Discover, build, and grow your entrepreneurial journey
          with our college startup ecosystem.
        </p>

        <div className="founder-strip">
          <div className="avatar-stack">
            <span>AR</span>
            <span>RM</span>
            <span>IV</span>
            <span>+8</span>
          </div>
          <div>
            <b>1,240+ student innovators</b>
            <small>building the future on campus</small>
          </div>
        </div>
      </div>

      <div className="orb orb-one" />
      <div className="orb orb-two" />

      <div className="auth-card-float">
        <span className="float-icon"><Icon name="trend" /></span>
        <div>
          <small>Ventures launched</small>
          <b>184 <i>+24%</i></b>
        </div>
      </div>

      <p className="auth-footer">
        Trusted by the College Innovation & Incubation Cell
      </p>
    </section>
  );
}


export default function App() {
  const [mode, setMode] = useState("login");
  const [loggedIn, setLoggedIn] = useState(false);
  const [selectedRole, setSelectedRole] = useState("student");

  function handleLogin(role) {
    setSelectedRole(role);
    setLoggedIn(true);
  }

  function handleLogout() {
    setLoggedIn(false);
    setMode("login");
  }

  if (loggedIn) {
  if (selectedRole === "student") {
    return <StudentDashboard onLogout={handleLogout} />;
  }

  if (selectedRole === "admin") {
    return <AdminDashboard />;
  }

  return (
    <main className="auth-page">
      <section className="auth-form-wrap">
        <h2>Mentor workspace</h2>
        <p>This workspace will be developed in the next milestone.</p>
        <button
          className="primary-btn"
          onClick={handleLogout}
        >
          Back to login
        </button>
      </section>
    </main>
  );
}

  return (
    <main className="auth-page">
      <AuthStory />

      <section className="auth-form-wrap">
        <div className="mobile-brand">
          <Brand />
        </div>

        {mode === "login" && (
          <Login
            onSignup={() => setMode("signup")}
            onForgot={() => setMode("forgot")}
            onLogin={handleLogin}
          />
        )}

        {mode === "signup" && (
          <Signup onLogin={() => setMode("login")} />
        )}

        {mode === "forgot" && (
          <ForgotPassword onLogin={() => setMode("login")} />
        )}

        <p className="secure-note">
          <Icon name="shield" size={14} />
          Your data is protected with enterprise-grade security
        </p>
      </section>
    </main>
  );
}
