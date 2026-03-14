import { useState, useEffect, useRef } from "react";
import { Navigate, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";

export default function AdminLoginPage() {
  const { user, loading, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [activeField, setActiveField] = useState(null);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [activeSquare, setActiveSquare] = useState(0);

  const containerRef = useRef(null);

  useEffect(() => {
    setIsVisible(true);

    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    const interval = setInterval(() => {
      setActiveSquare((prev) => (prev + 1) % 4);
    }, 2000);

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearInterval(interval);
    };
  }, []);

  if (loading)
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-indigo-500/30 border-t-indigo-500 rounded-xl animate-spin"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur-xl opacity-50 animate-pulse"></div>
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await api.post("/auth/admin/login", { email, password });
      login(res.data.user);
      navigate("/admin");
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  // Floating squares data
  const floatingSquares = [
    {
      size: 300,
      top: 10,
      left: 5,
      color: "from-indigo-600/20 to-purple-600/20",
      delay: 0,
      rotate: 15,
    },
    {
      size: 400,
      top: 40,
      left: 60,
      color: "from-purple-600/20 to-pink-600/20",
      delay: 1,
      rotate: 30,
    },
    {
      size: 250,
      top: 70,
      left: 20,
      color: "from-blue-600/20 to-indigo-600/20",
      delay: 2,
      rotate: 45,
    },
    {
      size: 350,
      top: 20,
      left: 70,
      color: "from-pink-600/20 to-rose-600/20",
      delay: 3,
      rotate: 60,
    },
  ];

  // Feature squares
  const featureSquares = [
    {
      icon: "📊",
      title: "Analytics",
      color: "from-indigo-500 to-blue-500",
      value: "24/7",
    },
    {
      icon: "👥",
      title: "Students",
      color: "from-purple-500 to-pink-500",
      value: "1,234",
    },
    {
      icon: "📚",
      title: "Quizzes",
      color: "from-orange-500 to-red-500",
      value: "56",
    },
    {
      icon: "🏆",
      title: "Avg Score",
      color: "from-green-500 to-emerald-500",
      value: "85%",
    },
  ];

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-4 overflow-hidden"
    >
      {/* Dynamic Animated Background */}
      <div className="fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#1a1a2e] to-[#16213e]">
          {/* Gradient Orbs */}
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-pink-600/10 rounded-full blur-3xl animate-pulse delay-2000"></div>

          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-30">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `
                linear-gradient(rgba(99,102,241,0.2) 1px, transparent 1px),
                linear-gradient(90deg, rgba(168,85,247,0.2) 1px, transparent 1px)
              `,
                backgroundSize: "60px 60px",
                transform: `perspective(500px) rotateX(60deg) translateY(${mousePosition.y}px)`,
              }}
            ></div>
          </div>

          {/* Large Floating Squares */}
          {floatingSquares.map((square, index) => (
            <div
              key={index}
              className="absolute animate-float-slow"
              style={{
                width: `${square.size}px`,
                height: `${square.size}px`,
                top: `${square.top}%`,
                left: `${square.left}%`,
                background: `linear-gradient(135deg, ${
                  square.color.split(" ")[1]
                }, ${square.color.split(" ")[3]})`,
                borderRadius: "40px",
                transform: `rotate(${square.rotate}deg) translate(${
                  mousePosition.x * (index + 1)
                }px, ${mousePosition.y * (index + 1)}px)`,
                animationDelay: `${square.delay}s`,
                border: "1px solid rgba(255,255,255,0.1)",
                backdropFilter: "blur(10px)",
              }}
            />
          ))}

          {/* Small Floating Cubes */}
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-white/5 border border-white/10 animate-float-square"
              style={{
                width: `${20 + (i % 20)}px`,
                height: `${20 + (i % 20)}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                transform: `rotate(${i * 36}deg)`,
                animationDelay: `${i * 0.2}s`,
                borderRadius: "8px",
                backdropFilter: "blur(4px)",
              }}
            />
          ))}

          {/* Glowing Dots */}
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-white rounded-full animate-glow"
              style={{
                width: `${Math.random() * 8 + 2}px`,
                height: `${Math.random() * 8 + 2}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.5,
                animationDelay: `${Math.random() * 3}s`,
                boxShadow: "0 0 10px rgba(255,255,255,0.5)",
              }}
            />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-5xl">
        {/* Decorative Square Elements */}
        <div className="absolute -top-20 -left-20 w-60 h-60 bg-gradient-to-br from-indigo-600/30 to-purple-600/30 rounded-3xl blur-2xl animate-pulse"></div>
        <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-3xl blur-2xl animate-pulse delay-1000"></div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Feature Squares Grid */}
          <div
            className={`relative transform transition-all duration-1000 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "-translate-x-10 opacity-0"
            }`}
          >
            <div className="relative">
              {/* Main Feature Display */}
              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 via-purple-600/10 to-pink-600/10"></div>
                  <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl"></div>
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"></div>
                </div>

                {/* Header */}
                <div className="relative mb-8">
                  <h2 className="text-3xl font-black text-white mb-2">
                    Admin Dashboard
                  </h2>
                  <p className="text-gray-400">
                    Manage your quizzes and students
                  </p>

                  {/* Active Status */}
                  <div className="absolute top-0 right-0 flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
                    <span className="text-sm text-gray-400">Live</span>
                  </div>
                </div>

                {/* Feature Squares Grid */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {featureSquares.map((feature, index) => (
                    <div
                      key={index}
                      className="relative group cursor-pointer"
                      onMouseEnter={() => setActiveSquare(index)}
                    >
                      <div
                        className={`absolute -inset-0.5 bg-gradient-to-r ${
                          feature.color
                        } rounded-2xl blur opacity-0 group-hover:opacity-50 transition-opacity ${
                          activeSquare === index ? "opacity-75" : ""
                        }`}
                      ></div>
                      <div className="relative bg-white/5 border border-white/10 rounded-2xl p-4 overflow-hidden">
                        {/* Animated Background */}
                        <div
                          className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-20 transition-opacity`}
                        ></div>

                        <div className="relative">
                          <span className="text-3xl mb-2 block">
                            {feature.icon}
                          </span>
                          <div className="text-2xl font-bold text-white mb-1">
                            {feature.value}
                          </div>
                          <div className="text-sm text-gray-400">
                            {feature.title}
                          </div>
                        </div>

                        {/* Corner Decoration */}
                        <div
                          className={`absolute -bottom-8 -right-8 w-16 h-16 bg-gradient-to-br ${feature.color} rounded-full opacity-20 group-hover:opacity-40 transition-opacity`}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Activity Chart */}
                <div className="relative bg-white/5 border border-white/10 rounded-2xl p-4">
                  <h3 className="text-sm font-medium text-gray-400 mb-3">
                    Weekly Activity
                  </h3>
                  <div className="flex items-end gap-2 h-20">
                    {[65, 45, 80, 55, 70, 85, 60].map((height, i) => (
                      <div
                        key={i}
                        className="flex-1 flex flex-col items-center gap-1 group"
                      >
                        <div
                          className="w-full bg-gradient-to-t from-indigo-500 to-purple-500 rounded-t-lg transition-all duration-300 group-hover:from-pink-500 group-hover:to-rose-500"
                          style={{ height: `${height}%` }}
                        ></div>
                        <span className="text-xs text-gray-500">
                          {["M", "T", "W", "T", "F", "S", "S"][i]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Decorative Square Elements */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/10 rounded-3xl rotate-12 border border-white/5"></div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-500/10 rounded-3xl -rotate-12 border border-white/5"></div>
              </div>

              {/* Floating Stats Card */}
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-3xl shadow-2xl animate-float p-4 flex flex-col justify-center">
                <div className="text-3xl font-black text-white mb-1">98%</div>
                <div className="text-sm text-white/80">Satisfaction Rate</div>
                <div className="mt-2 flex gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <span key={i} className="text-yellow-400">
                      ★
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Login Square */}
          <div
            className={`relative transform transition-all duration-1000 delay-300 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "translate-x-10 opacity-0"
            }`}
            style={{
              transform: `perspective(1000px) rotateY(${
                mousePosition.x * 0.2
              }deg) rotateX(${mousePosition.y * 0.1}deg)`,
            }}
          >
            {/* Main Login Square */}
            <div className="relative">
              {/* Outer Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl blur-2xl opacity-40 animate-pulse"></div>

              {/* Login Card */}
              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
                {/* Animated Gradient Background */}
                <div className="absolute inset-0">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 via-purple-600/10 to-pink-600/10"></div>

                  {/* Moving Light Effect */}
                  <div
                    className="absolute w-64 h-64 bg-gradient-to-r from-indigo-500/30 to-purple-500/30 rounded-full blur-3xl"
                    style={{
                      transform: `translate(${mousePosition.x * 2}px, ${
                        mousePosition.y * 2
                      }px)`,
                    }}
                  ></div>
                </div>

                {/* Header Section */}
                <div className="relative p-8 border-b border-white/10">
                  <div className="flex items-center gap-4">
                    {/* Logo Square */}
                    <div className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                      <div className="relative w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                        <span className="text-white font-black text-2xl">
                          A
                        </span>
                      </div>
                    </div>

                    <div>
                      <h1 className="text-2xl font-bold text-white">
                        Admin Access
                      </h1>
                      <p className="text-sm text-gray-400">
                        Secure faculty portal
                      </p>
                    </div>
                  </div>

                  {/* Security Badges */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    <span className="px-3 py-1 bg-indigo-500/20 border border-indigo-500/30 rounded-xl text-xs text-indigo-400 flex items-center gap-1">
                      <span>🔒</span> 256-bit
                    </span>
                    <span className="px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-xl text-xs text-purple-400 flex items-center gap-1">
                      <span>🛡️</span> 2FA
                    </span>
                    <span className="px-3 py-1 bg-pink-500/20 border border-pink-500/30 rounded-xl text-xs text-pink-400 flex items-center gap-1">
                      <span>⚡</span> SSL
                    </span>
                  </div>
                </div>

                {/* Form Section */}
                <div className="relative p-8">
                  {/* Error Message */}
                  {error && (
                    <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-2xl">
                      <p className="text-red-400 text-sm text-center flex items-center justify-center gap-2">
                        <span>⚠️</span> {error}
                      </p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Email Field */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Email Address
                      </label>
                      <div className="relative group">
                        <div
                          className={`absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity ${
                            activeField === "email" ? "opacity-50" : ""
                          }`}
                        ></div>

                        <div className="relative flex items-center bg-white/5 border border-white/10 rounded-2xl overflow-hidden group-hover:border-indigo-500/50 transition-all">
                          <div className="px-4 py-4 bg-gradient-to-r from-indigo-500/20 to-purple-500/20">
                            <svg
                              className="w-5 h-5 text-indigo-400"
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
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="admin@quizverse.com"
                            className="flex-1 px-4 py-4 bg-transparent text-white placeholder-gray-500 focus:outline-none"
                            onFocus={() => setActiveField("email")}
                            onBlur={() => setActiveField(null)}
                            required
                          />
                        </div>
                      </div>
                    </div>

                    {/* Password Field */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Password
                      </label>
                      <div className="relative group">
                        <div
                          className={`absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity ${
                            activeField === "password" ? "opacity-50" : ""
                          }`}
                        ></div>

                        <div className="relative flex items-center bg-white/5 border border-white/10 rounded-2xl overflow-hidden group-hover:border-purple-500/50 transition-all">
                          <div className="px-4 py-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20">
                            <svg
                              className="w-5 h-5 text-purple-400"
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
                            type={passwordVisible ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="flex-1 px-4 py-4 bg-transparent text-white placeholder-gray-500 focus:outline-none"
                            onFocus={() => setActiveField("password")}
                            onBlur={() => setActiveField(null)}
                            required
                          />

                          <button
                            type="button"
                            onClick={() => setPasswordVisible(!passwordVisible)}
                            className="px-4 py-4 text-gray-400 hover:text-white transition-colors"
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

                    {/* Options */}
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-2 cursor-pointer group">
                        <div className="relative">
                          <input type="checkbox" className="sr-only" />
                          <div className="w-5 h-5 bg-white/5 border-2 border-white/20 rounded-xl group-hover:border-indigo-400/50 transition-colors"></div>
                        </div>
                        <span className="text-sm text-gray-400 group-hover:text-gray-300">
                          Remember me
                        </span>
                      </label>

                      <a
                        href="#"
                        className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
                      >
                        Forgot password?
                      </a>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="relative w-full group mt-4 overflow-hidden"
                    >
                      <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-75 group-hover:opacity-100 transition-all duration-300 animate-pulse"></div>
                      <div className="relative py-5 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-indigo-700 to-purple-700 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>

                        <div className="relative flex items-center justify-center gap-3">
                          {submitting ? (
                            <>
                              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                              <span className="text-white font-bold text-lg">
                                AUTHENTICATING...
                              </span>
                            </>
                          ) : (
                            <>
                              <span className="text-white font-bold text-lg">
                                ACCESS DASHBOARD
                              </span>
                              <svg
                                className="w-5 h-5 text-white/70 group-hover:translate-x-2 transition-transform"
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
                            </>
                          )}
                        </div>
                      </div>
                    </button>

                    {/* Divider */}
                    <div className="relative py-4">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-white/10"></div>
                      </div>
                      <div className="relative flex justify-center">
                        <span className="px-4 bg-[#0a0a0f] text-xs text-gray-500">
                          secure authentication
                        </span>
                      </div>
                    </div>

                    {/* Student Link */}
                    <div className="text-center">
                      <Link
                        to="/login"
                        className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
                      >
                        <span>Are you a student?</span>
                        <span className="text-indigo-400 group-hover:underline">
                          Student Login →
                        </span>
                      </Link>
                    </div>
                  </form>
                </div>

                {/* Bottom Status Bar */}
                <div className="relative px-8 py-4 bg-white/5 border-t border-white/10">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500 flex items-center gap-2">
                      <span className="w-1 h-1 bg-green-500 rounded-full"></span>
                      Secure Connection
                    </span>
                    <span className="text-gray-500">v2.4.0</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Back Link */}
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
        </div>
      </div>

      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(50px, -30px) rotate(5deg); }
          75% { transform: translate(-30px, 50px) rotate(-5deg); }
        }
        @keyframes float-square {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(30px, 30px) rotate(120deg); }
          66% { transform: translate(-30px, -30px) rotate(240deg); }
        }
        @keyframes glow {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.5); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-float-slow {
          animation: float-slow 15s ease-in-out infinite;
        }
        .animate-float-square {
          animation: float-square 12s ease-in-out infinite;
        }
        .animate-glow {
          animation: glow 3s ease-in-out infinite;
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        .delay-1000 {
          animation-delay: 1s;
        }
        .delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
}
