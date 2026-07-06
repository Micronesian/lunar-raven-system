import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2 } from "lucide-react";
import { apiPost } from "../config/api";

const tokens = {
  colors: {
    primary: "#5645d4",
    primaryPressed: "#4534b3",
    primaryDeep: "#3a2a99",
    onPrimary: "#ffffff",
    canvas: "#ffffff",
    surface: "#f6f5f4",
    hairline: "#e5e3df",
    hairlineStrong: "#c8c4be",
    ink: "#1a1a1a",
    charcoal: "#37352f",
    slate: "#5d5b54",
    steel: "#787671",
    stone: "#a4a097",
    muted: "#bbb8b1",
    semanticError: "#e03131",
    semanticSuccess: "#1aae39",
    linkBlue: "#0075de",
  },
  radii: {
    md: "8px",
    lg: "12px",
    xl: "16px",
    xxl: "20px",
  },
  shadows: {
    sm: "0 1px 3px rgba(0,0,0,0.1)",
    md: "0 4px 12px rgba(0,0,0,0.15)",
    lg: "0 8px 24px rgba(0,0,0,0.2)",
  },
  typography: {
    displayFont: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
    bodyFont: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
  },
};

export default function StudentLoginForm() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await apiPost("/api/auth/login", { email, password });

      if (data?.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user ?? {}));
        navigate("/dashboard");
      } else {
        throw new Error("Invalid response from server");
      }
    } catch (err) {
      setError(err?.message || "Login failed. Please check your credentials and try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputBase =
    "w-full outline-none transition-colors duration-200 placeholder:text-[#bbb8b1]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full max-w-md mx-auto"
      style={{ fontFamily: tokens.typography.bodyFont }}
    >
      <div
        className="bg-white border"
        style={{
          borderRadius: tokens.radii.xxl,
          borderColor: tokens.colors.hairline,
          boxShadow: tokens.shadows.md,
          padding: "40px",
        }}
      >
        <div className="mb-8">
          <h2
            className="text-[28px] font-semibold tracking-[-0.5px] leading-[1.25]"
            style={{
              fontFamily: tokens.typography.displayFont,
              color: tokens.colors.ink,
            }}
          >
            Student Login
          </h2>
          <p
            className="mt-2 text-[16px] leading-[1.55]"
            style={{ color: tokens.colors.slate }}
          >
            Sign in to access your dashboard, courses, and attendance.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label
              htmlFor="student-email"
              className="block text-[13px] font-semibold leading-[1.40] mb-1.5"
              style={{ color: tokens.colors.charcoal }}
            >
              Email address
            </label>
            <div
              className="flex items-center gap-2.5 border px-3.5 py-2.5 transition-all duration-200 focus-within:border-[#5645d4] focus-within:ring-1 focus-within:ring-[#5645d4]/20"
              style={{
                borderRadius: tokens.radii.md,
                borderColor: tokens.colors.hairline,
                backgroundColor: tokens.colors.canvas,
              }}
            >
              <Mail
                size={18}
                strokeWidth={1.8}
                style={{ color: tokens.colors.stone }}
              />
              <input
                id="student-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@college.edu"
                className={inputBase}
                style={{
                  fontFamily: tokens.typography.bodyFont,
                  fontSize: "16px",
                  color: tokens.colors.ink,
                  background: "transparent",
                }}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="student-password"
              className="block text-[13px] font-semibold leading-[1.40] mb-1.5"
              style={{ color: tokens.colors.charcoal }}
            >
              Password
            </label>
            <div
              className="flex items-center gap-2.5 border px-3.5 py-2.5 transition-all duration-200 focus-within:border-[#5645d4] focus-within:ring-1 focus-within:ring-[#5645d4]/20"
              style={{
                borderRadius: tokens.radii.md,
                borderColor: tokens.colors.hairline,
                backgroundColor: tokens.colors.canvas,
              }}
            >
              <Lock
                size={18}
                strokeWidth={1.8}
                style={{ color: tokens.colors.stone }}
              />
              <input
                id="student-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className={`${inputBase} flex-1`}
                style={{
                  fontFamily: tokens.typography.bodyFont,
                  fontSize: "16px",
                  color: tokens.colors.ink,
                  background: "transparent",
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="shrink-0 p-0.5 rounded hover:bg-[#f6f5f4] transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff
                    size={18}
                    strokeWidth={1.8}
                    style={{ color: tokens.colors.steel }}
                  />
                ) : (
                  <Eye
                    size={18}
                    strokeWidth={1.8}
                    style={{ color: tokens.colors.steel }}
                  />
                )}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="text-[13px] font-medium leading-[1.40]"
              style={{ color: tokens.colors.semanticError }}
            >
              {error}
            </motion.div>
          )}

          {/* Submit */}
          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center justify-center gap-2 text-white font-medium transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
            style={{
              backgroundColor: loading
                ? tokens.colors.hairline
                : tokens.colors.primary,
              borderRadius: tokens.radii.md,
              padding: "12px 18px",
              fontFamily: tokens.typography.bodyFont,
              fontSize: "14px",
              lineHeight: 1.3,
            }}
            onMouseEnter={(e) => {
              if (!loading) e.currentTarget.style.backgroundColor = tokens.colors.primaryPressed;
            }}
            onMouseLeave={(e) => {
              if (!loading) e.currentTarget.style.backgroundColor = tokens.colors.primary;
            }}
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Signing in…
              </>
            ) : (
              <>
                Sign In
                <ArrowRight size={16} strokeWidth={2} />
              </>
            )}
          </motion.button>
        </form>

        {/* Footer links */}
        <div className="mt-6 flex items-center justify-between">
          <Link
            to="/login"
            onClick={(e) => {
              e.preventDefault();
              setError("Please contact your administrator to reset your password.");
            }}
            className="text-[13px] font-medium leading-[1.40] hover:underline"
            style={{ color: tokens.colors.linkBlue }}
          >
            Forgot password?
          </Link>
          <span
            className="text-[13px] leading-[1.40]"
            style={{ color: tokens.colors.muted }}
          >
            Need help?{" "}
            <Link
              to="/login"
              className="font-medium hover:underline"
              style={{ color: tokens.colors.linkBlue }}
            >
              Contact support
            </Link>
          </span>
        </div>
      </div>
    </motion.div>
  );
}
