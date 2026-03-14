import { Navigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState, useEffect, useRef } from "react";

export default function LoginPage() {
  const { user, loading } = useAuth();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [activeField, setActiveField] = useState(null);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const containerRef = useRef(null);
  const emailInputRef = useRef(null);
  const passwordInputRef = useRef(null);

  useEffect(() => {
    setIsVisible(true);

    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setIsTyping(true);
    setTimeout(() => setIsTyping(false), 1000);
  };

  if (loading)
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
        </div>
      </div>
    );

  if (user)
    return (
      <Navigate
        to={
          user.role === "teacher" || user.role === "admin"
            ? "/admin"
            : "/dashboard"
        }
      />
    );

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-4 overflow-hidden"
    >
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#1a1a2e] to-[#16213e]">
          {/* Animated Grid */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
              `,
              backgroundSize: "40px 40px",
              transform: `perspective(500px) rotateX(60deg) translateY(${mousePosition.y}px)`,
              transformOrigin: "top",
              height: "200%",
              top: "-50%",
            }}
          />

          {/* Floating Orbs */}
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full blur-3xl animate-float-3d"
              style={{
                width: `${400 + i * 200}px`,
                height: `${400 + i * 200}px`,
                background: `radial-gradient(circle at 30% 30%, 
                  ${i === 0 ? "#4f46e5" : i === 1 ? "#8b5cf6" : "#ec4899"}, 
                  transparent 70%)`,
                top: `${20 + i * 20}%`,
                left: `${10 + i * 30}%`,
                opacity: 0.1 + i * 0.05,
                transform: `translate(${mousePosition.x * (i + 1)}px, ${
                  mousePosition.y * (i + 1)
                }px)`,
                transition: "transform 0.1s ease-out",
              }}
            />
          ))}

          {/* Floating Particles */}
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                opacity: 0.2 + Math.random() * 0.3,
                animation: `float-particle ${
                  5 + Math.random() * 10
                }s linear infinite`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-md">
        {/* Decorative Elements */}
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-indigo-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-purple-500/30 rounded-full blur-3xl animate-pulse delay-1000"></div>

        {/* Login Card */}
        <div
          className={`relative transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
          style={{
            transform: `perspective(1000px) rotateX(${
              mousePosition.y * 0.5
            }deg) rotateY(${mousePosition.x * 0.5}deg)`,
          }}
        >
          {/* Glow Effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl blur-2xl opacity-20 animate-pulse"></div>

          {/* Main Card */}
          <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
            {/* Animated Header */}
            <div className="relative h-40 overflow-hidden">
              {/* Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
                {/* Animated Waves */}
                <div className="absolute inset-0 opacity-30">
                  <div className="absolute -top-40 -left-40 w-80 h-80 bg-white/20 rounded-full blur-3xl animate-pulse"></div>
                  <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-white/20 rounded-full blur-3xl animate-pulse delay-700"></div>
                </div>

                {/* Animated Lines */}
                <div className="absolute inset-0">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute h-px bg-white/10"
                      style={{
                        top: `${20 + i * 15}%`,
                        left: "-10%",
                        width: "120%",
                        transform: `rotate(${i * 2}deg)`,
                        animation: `slideLine ${8 + i * 2}s linear infinite`,
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Logo and Title */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center shadow-2xl animate-float">
                    <span className="text-white font-black text-2xl">QZ</span>
                  </div>
                  <span className="text-2xl font-black text-white tracking-wider">
                    QUIZVERSE
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                  <span className="text-xs text-white/60 uppercase tracking-wider">
                    Online • Ready
                  </span>
                  <div className="w-1 h-1 bg-white/60 rounded-full animate-ping delay-300"></div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
            </div>

            {/* Form Content */}
            <div className="p-8">
              {/* Welcome Text */}
              <div className="text-center mb-8">
                <h1 className="text-3xl font-black bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                  Welcome Back
                </h1>
                <p className="text-gray-400">
                  Sign in to continue your learning journey
                </p>
              </div>

              {/* Google Sign In Button - Modern Design */}
              <a
                href="/auth/google"
                className="group relative block w-full mb-8"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-0 group-hover:opacity-75 transition-all duration-500 group-hover:duration-200"></div>

                <div className="relative flex items-center justify-center gap-3 px-6 py-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden">
                  {/* Animated background on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>

                  {/* Google Icon with animation */}
                  <div className="relative transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                  </div>

                  <span className="relative text-white font-medium">
                    Continue with Google
                  </span>

                  {/* Animated arrow */}
                  <svg
                    className="relative w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </div>
              </a>

              {/* OR Divider with Animation */}
              <div className="relative mb-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/10"></div>
                </div>
                <div className="relative flex justify-center">
                  <span className="px-4 bg-[#0a0a0f] text-gray-400 text-sm">
                    or sign in with email
                  </span>
                </div>
              </div>

              {/* Modern Email Field */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-2 ml-1">
                  Email Address
                </label>
                <div className="relative">
                  {/* Animated border glow */}
                  <div
                    className={`absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-0 transition-all duration-300 ${
                      activeField === "email" ? "opacity-50" : ""
                    }`}
                  ></div>

                  {/* Input container */}
                  <div className="relative">
                    {/* Email Icon */}
                    <div className="absolute left-4 top-1/2 -translate-y-1/2">
                      <svg
                        className={`w-5 h-5 transition-colors duration-300 ${
                          activeField === "email"
                            ? "text-indigo-400"
                            : "text-gray-500"
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>

                    <input
                      ref={emailInputRef}
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter your email"
                      className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 transition-all duration-300"
                      onFocus={() => setActiveField("email")}
                      onBlur={() => setActiveField(null)}
                    />

                    {/* Active indicator */}
                    <div
                      className={`absolute right-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full transition-all duration-300 ${
                        activeField === "email"
                          ? "bg-indigo-400 animate-pulse"
                          : "bg-gray-500"
                      }`}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Modern Password Field */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2 ml-1">
                  <label className="text-sm font-medium text-gray-300">
                    Password
                  </label>
                  <a
                    href="#"
                    className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    Forgot?
                  </a>
                </div>
                <div className="relative">
                  {/* Animated border glow */}
                  <div
                    className={`absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-0 transition-all duration-300 ${
                      activeField === "password" ? "opacity-50" : ""
                    }`}
                  ></div>

                  {/* Input container */}
                  <div className="relative">
                    {/* Lock Icon */}
                    <div className="absolute left-4 top-1/2 -translate-y-1/2">
                      <svg
                        className={`w-5 h-5 transition-colors duration-300 ${
                          activeField === "password"
                            ? "text-indigo-400"
                            : "text-gray-500"
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                        />
                      </svg>
                    </div>

                    <input
                      ref={passwordInputRef}
                      type={passwordVisible ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="Enter your password"
                      className="w-full pl-12 pr-12 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 transition-all duration-300"
                      onFocus={() => setActiveField("password")}
                      onBlur={() => setActiveField(null)}
                    />

                    {/* Toggle Password Visibility */}
                    <button
                      type="button"
                      onClick={() => setPasswordVisible(!passwordVisible)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        {passwordVisible ? (
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                          />
                        ) : (
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        )}
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              {/* Password Strength Indicator (shows when typing) */}
              {isTyping && formData.password && (
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 transition-all duration-300"
                        style={{
                          width: `${Math.min(
                            formData.password.length * 10,
                            100
                          )}%`,
                        }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-400">
                      {formData.password.length < 6
                        ? "Weak"
                        : formData.password.length < 10
                        ? "Medium"
                        : "Strong"}
                    </span>
                  </div>
                </div>
              )}

              {/* Sign In Button - Modern Design */}
              <button className="group relative w-full mb-6">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl blur opacity-75 group-hover:opacity-100 transition-all duration-300 animate-pulse"></div>
                <div className="relative px-6 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl overflow-hidden">
                  {/* Animated background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-700 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Button content */}
                  <div className="relative flex items-center justify-center gap-3">
                    <span className="text-white font-bold text-lg tracking-wider">
                      SIGN IN
                    </span>

                    {/* Animated lock icon */}
                    <svg
                      className="w-5 h-5 text-white/70 group-hover:translate-x-1 group-hover:text-white transition-all duration-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  </div>
                </div>
              </button>

              {/* Teacher Login Link with Animation */}
              <div className="text-center pt-4 border-t border-white/10">
                <p className="text-gray-400">
                  Are you a teacher?{" "}
                  <Link
                    to="/admin/login"
                    className="relative inline-flex items-center gap-1 text-indigo-400 hover:text-indigo-300 font-medium transition-colors group"
                  >
                    <span>Login here</span>
                    <svg
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </Link>
                </p>
              </div>
            </div>

            {/* Bottom gradient line */}
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
          </div>
        </div>

        {/* Back to Home Link */}
        <div className="mt-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
          >
            <svg
              className="w-4 h-4 group-hover:-translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            <span>Back to Home</span>
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes float-particle {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0.2;
          }
          25% {
            transform: translateY(-100px) translateX(50px);
            opacity: 0.5;
          }
          50% {
            transform: translateY(-200px) translateX(-50px);
            opacity: 0.3;
          }
          75% {
            transform: translateY(-300px) translateX(100px);
            opacity: 0.1;
          }
          100% {
            transform: translateY(-400px) translateX(0);
            opacity: 0;
          }
        }

        @keyframes float-3d {
          0%, 100% {
            transform: translateZ(0) translateY(0) scale(1);
          }
          50% {
            transform: translateZ(100px) translateY(-20px) scale(1.1);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-5px) rotate(5deg);
          }
        }

        @keyframes slideLine {
          0% {
            transform: translateX(-100%) rotate(2deg);
          }
          100% {
            transform: translateX(100%) rotate(2deg);
          }
        }

        .animate-float-3d {
          animation: float-3d 10s ease-in-out infinite;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </div>
  );
}
