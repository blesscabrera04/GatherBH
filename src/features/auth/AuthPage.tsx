import { supabase } from "../../lib/supabase";
import { useState } from "react";
import type { FormEvent } from "react";
import type { AccountType, AuthMode } from "../../types";
import { photos } from "../../data/marketplace";
import { Icon, Arrow, Logo, UsersIcon } from "../../components/Icons";

export function AuthPage({
  onBack,
  onLogin,
}: {
  onBack: () => void;
  onLogin: (role: AccountType, email: string) => void;
}) {
  const [mode, setMode] = useState<AuthMode>("login");
  const [accountType, setAccountType] = useState<AccountType>("customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [credentialsError, setCredentialsError] = useState("");
  const [busy, setBusy] = useState(false);
  const [created, setCreated] = useState(false);

  const changeMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setSubmitted(false);
    setCredentialsError("");
    setCreated(false);
  };

  const errors = {
    email:
      submitted &&
      (!email
        ? "Email is required"
        : !email.includes("@")
          ? "Enter a valid email address"
          : ""),
    password:
      submitted &&
      (!password
        ? "Password is required"
        : password.length < 6
          ? "Use at least 6 characters"
          : ""),
    confirm:
      submitted &&
      mode === "register" &&
      (!confirmPassword
        ? "Please confirm your password"
        : confirmPassword !== password
          ? "Passwords do not match"
          : ""),
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    setCredentialsError("");
    setCreated(false);

    const validEmail = email.includes("@");
    const validPassword = password.length >= 6;
    const validConfirm =
      mode === "login" ||
      (confirmPassword.length > 0 && password === confirmPassword);

    if (!validEmail || !validPassword || !validConfirm || busy) return;

    setBusy(true);

    try {
      if (mode === "register") {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { role: accountType },
            emailRedirectTo: window.location.origin,
          },
        });

        if (error) throw error;

        if (!data.session) {
          setCreated(true);
          return;
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) throw error;
      }

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        throw userError ?? new Error("No authenticated user");
      }

      const { data: profile, error } = await supabase
        .from("profiles")
        .select("role,email")
        .eq("id", user.id)
        .single();

      if (
        error ||
        !profile ||
        !["customer", "business"].includes(profile.role)
      ) {
        await supabase.auth.signOut();
        throw new Error("Unable to load your account profile.");
      }

      onLogin(profile.role as AccountType, profile.email);
    } catch (error) {
      setCredentialsError(
        error instanceof Error
          ? error.message
          : "Authentication failed. Please try again."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-visual">
        <div className="auth-visual-top">
          <Logo light />

          <button onClick={onBack}>
            <Icon>
              <path
                d="M19 12H5M11 18l-6-6 6-6"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
              />
            </Icon>{" "}
            Back to home
          </button>
        </div>

        <div className="auth-visual-content">
          <div className="eyebrow light">
            <span /> Plans are better shared
          </div>

          <h1>
            Your next favourite
            <br />
            memory starts here.
          </h1>

          <p>
            Discover more to do, together, across Bahrain.
          </p>
        </div>

        <div className="auth-photo-strip">
          <img
            alt="Dinner prepared for a group"
            src={photos.food}
          />
          <img
            alt="Friends at the cinema"
            src={photos.cinema}
          />
          <img
            alt="Bowling activity"
            src={photos.recreation}
          />
        </div>
      </section>

      <section className="auth-form-side">
        <button className="mobile-back" onClick={onBack}>
          <Icon>
            <path
              d="M19 12H5M11 18l-6-6 6-6"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
            />
          </Icon>{" "}
          Back
        </button>

        <div className="auth-form-shell">
          <div className="auth-heading">
            <span>
              {mode === "login" ? "Welcome back" : "Join Gather BH"}
            </span>

            <h2>
              {mode === "login"
                ? "Good to see you again."
                : "Create your account."}
            </h2>

            <p>
              {mode === "login"
                ? "Log in to claim offers and keep your plans in one place."
                : "Start finding better plans for your group today."}
            </p>
          </div>

          <div className="auth-tabs">
            <button
              className={mode === "login" ? "active" : ""}
              onClick={() => changeMode("login")}
              disabled={busy}
            >
              Log In
            </button>

            <button
              className={mode === "register" ? "active" : ""}
              onClick={() => changeMode("register")}
              disabled={busy}
            >
              Create Account
            </button>
          </div>

          {mode === "register" && (
            <div className="account-picker">
              <label>I'm joining as</label>

              <div>
                <button
                  className={accountType === "customer" ? "active" : ""}
                  onClick={() => setAccountType("customer")}
                  disabled={busy}
                >
                  <span>
                    <UsersIcon />
                  </span>

                  <strong>Customer</strong>
                  <small>Find and claim deals</small>
                </button>

                <button
                  className={accountType === "business" ? "active" : ""}
                  onClick={() => setAccountType("business")}
                  disabled={busy}
                >
                  <span>
                    <Icon size={18}>
                      <path
                        d="M4 20V8h16v12M2 8l2-5h16l2 5M8 20v-6h8v6M3 8a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.6"
                      />
                    </Icon>
                  </span>

                  <strong>Business</strong>
                  <small>Manage offers & claims</small>
                </button>
              </div>
            </div>
          )}

          <form noValidate onSubmit={submit}>
            <label className="field">
              <span>Email address</span>

              <div className={errors.email ? "input-wrap error" : "input-wrap"}>
                <Icon>
                  <path
                    d="M4 5h16v14H4zM4 7l8 6 8-6"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.6"
                  />
                </Icon>

                <input
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  type="email"
                  autoComplete="email"
                  value={email}
                  disabled={busy}
                />
              </div>

              {errors.email && (
                <small className="error-text">{errors.email}</small>
              )}
            </label>

            <label className="field">
              <span>Password</span>

              <div className={errors.password ? "input-wrap error" : "input-wrap"}>
                <Icon>
                  <path
                    d="M6 10h12v10H6zM8.5 10V7.5a3.5 3.5 0 0 1 7 0V10M12 14v2"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.6"
                  />
                </Icon>

                <input
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="At least 6 characters"
                  type={showPassword ? "text" : "password"}
                  autoComplete={
                    mode === "register" ? "new-password" : "current-password"
                  }
                  value={password}
                  disabled={busy}
                />

                <button
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <Icon>
                    <path
                      d="M2.5 12s3.5-5.5 9.5-5.5 9.5 5.5 9.5 5.5-3.5 5.5-9.5 5.5S2.5 12 2.5 12Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />

                    <circle
                      cx="12"
                      cy="12"
                      r="2.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                  </Icon>
                </button>
              </div>

              {errors.password && (
                <small className="error-text">{errors.password}</small>
              )}
            </label>

            {mode === "register" && (
              <label className="field">
                <span>Confirm password</span>

                <div className={errors.confirm ? "input-wrap error" : "input-wrap"}>
                  <Icon>
                    <path
                      d="M6 10h12v10H6zM8.5 10V7.5a3.5 3.5 0 0 1 7 0V10M12 14v2"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.6"
                    />
                  </Icon>

                  <input
                    onChange={(event) =>
                      setConfirmPassword(event.target.value)
                    }
                    placeholder="Repeat your password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={confirmPassword}
                    disabled={busy}
                  />
                </div>

                {errors.confirm && (
                  <small className="error-text">{errors.confirm}</small>
                )}
              </label>
            )}

            {credentialsError && (
              <div className="form-alert" role="alert">
                <strong>Authentication unsuccessful.</strong>
                <span>{credentialsError}</span>
              </div>
            )}

            {created && (
              <div className="form-success" role="status">
                <strong>Check your email.</strong>
                <span>
                  Confirm your email address before logging in.
                </span>
              </div>
            )}

            <button
              className="auth-submit"
              type="submit"
              disabled={busy}
            >
              {busy
                ? "Please wait..."
                : mode === "login"
                  ? "Log In"
                  : `Create ${accountType === "business" ? "Business " : ""}Account`}
              {" "}
              <Arrow />
            </button>
          </form>

          <p className="auth-switch">
            {mode === "login"
              ? "New to Gather BH?"
              : "Already have an account?"}
            {" "}

            <button
              onClick={() =>
                changeMode(mode === "login" ? "register" : "login")
              }
              disabled={busy}
            >
              {mode === "login"
                ? "Create an account"
                : "Log in"}
            </button>
          </p>
        </div>
      </section>
    </main>
  );
}