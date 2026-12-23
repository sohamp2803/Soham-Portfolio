import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, Navigate, useNavigate } from "react-router";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function AdminLogin() {
  const { login, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  if (!loading && isAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const onSubmit = async (values) => {
    setServerError("");
    try {
      await login(values);
      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      setServerError(
        err.message || "Unable to sign in. Check your credentials and server."
      );
    }
  };

  return (
    <div className="admin-font min-h-screen w-full bg-[#070707] text-white relative overflow-hidden flex items-center justify-center p-4 sm:p-6 select-text">
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#9ad872]/15 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-violet-600/15 blur-[120px]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 w-full max-w-md">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>

        <div className="rounded-3xl border border-white/10 bg-[#121212]/90 backdrop-blur-xl shadow-2xl p-7 sm:p-9">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#9ad872]/15 border border-[#9ad872]/30 flex items-center justify-center text-[#9ad872]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-white">
                  Admin Panel
                </h1>
                <p className="text-xs text-neutral-400">
                  Soham Portfolio CMS
                </p>
              </div>
            </div>
            <Sparkles className="w-5 h-5 text-[#9ad872]/80" />
          </div>

          <p className="text-sm text-neutral-400 mb-6 leading-relaxed">
            Sign in to control every section, project, photo, color, font, and
            contact link dynamically via MongoDB.
          </p>

          {serverError && (
            <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            {/* Email */}
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-medium uppercase tracking-wider text-neutral-400 mb-2"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  placeholder="admin@soham.dev"
                  className={`w-full rounded-xl bg-black/50 border pl-10 pr-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 transition ${
                    errors.email
                      ? "border-red-500/60 focus:ring-red-500/30"
                      : "border-white/10 focus:border-[#9ad872]/60 focus:ring-[#9ad872]/20"
                  }`}
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter a valid email address",
                    },
                  })}
                />
              </div>
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-400">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-medium uppercase tracking-wider text-neutral-400 mb-2"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter admin password"
                  className={`w-full rounded-xl bg-black/50 border pl-10 pr-11 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 transition ${
                    errors.password
                      ? "border-red-500/60 focus:ring-red-500/30"
                      : "border-white/10 focus:border-[#9ad872]/60 focus:ring-[#9ad872]/20"
                  }`}
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white transition"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1.5 text-xs text-red-400">
                  {errors.password.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-2 rounded-xl bg-[#9ad872] hover:bg-[#a8e282] disabled:opacity-60 disabled:cursor-not-allowed text-black font-semibold py-3 text-sm transition flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-black border-t-transparent animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In to Dashboard"
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-white/10 text-xs text-neutral-500 flex items-center justify-between">
            <span>Protected by JWT &amp; bcrypt</span>
            <span className="text-neutral-400 font-mono">MongoDB CMS</span>
          </div>
        </div>
      </div>
    </div>
  );
}
