import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";

const studentLinks = [
  { to: "/dashboard", label: "Dashboard", icon: "📊" },
  { to: "/quizzes", label: "Quizzes", icon: "📝" },
  { to: "/history", label: "History", icon: "📋" },
];

const adminLinks = [
  { to: "/admin", label: "Dashboard", icon: "📊" },
  { to: "/admin/quizzes", label: "All Quizzes", icon: "📚" },
  { to: "/admin/quizzes/new", label: "Create Quiz", icon: "✨" },
  { to: "/admin/students", label: "Students", icon: "👥" },
  { to: "/admin/results", label: "Results", icon: "📈" },
  { to: "/api/admin/export/results", label: "Export CSV", icon: "📥", external: true },
];

export default function Sidebar({ role }) {
  const [hoveredLink, setHoveredLink] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  const links =
    role === "teacher" || role === "admin" ? adminLinks : studentLinks;

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <aside
      className={`relative w-72 bg-[#0a0a0f] border-r border-white/10 min-h-[calc(100vh-4rem)] hidden md:block overflow-hidden transition-all duration-1000 transform ${
        isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
      }`}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#1a1a2e] to-[#16213e]">
          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `
                linear-gradient(rgba(99,102,241,0.2) 1px, transparent 1px),
                linear-gradient(90deg, rgba(168,85,247,0.2) 1px, transparent 1px)
              `,
                backgroundSize: "30px 30px",
              }}
            ></div>
          </div>

          {/* Floating Orbs */}
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-indigo-600/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

          {/* Floating Particles */}
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-white/10 rounded-full animate-float-particle"
              style={{
                width: `${Math.random() * 4 + 1}px`,
                height: `${Math.random() * 4 + 1}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Header with Logo */}
      <div className="relative p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-50 animate-pulse"></div>
            <div className="relative w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-black text-lg">
                {role === "teacher" || role === "admin" ? "A" : "S"}
              </span>
            </div>
          </div>
          <div>
            <h3 className="text-white font-bold">QuizVerse</h3>
            <p className="text-xs text-gray-400">
              {role === "teacher" || role === "admin"
                ? "Admin Portal"
                : "Student Portal"}
            </p>
          </div>
        </div>

        {/* Status Indicator */}
        <div className="absolute top-6 right-6 flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
          <span className="text-xs text-gray-400">Online</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="relative p-4 space-y-2">
        {links.map((link, index) => {
          if (link.external) {
            return (
              <a
                key={link.to}
                href={link.to}
                onMouseEnter={() => setHoveredLink(link.to)}
                onMouseLeave={() => setHoveredLink(null)}
                className={`relative block transition-all duration-300 transform ${
                  isVisible ? "translate-x-0" : "-translate-x-10"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="relative group">
                  <div
                    className={`absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-0 transition-all duration-300 ${
                      hoveredLink === link.to ? "opacity-30" : ""
                    }`}
                  ></div>
                  <div className="relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 hover:bg-white/5 border border-transparent hover:border-white/10">
                    <div className="relative w-8 h-8 flex items-center justify-center rounded-lg transition-all duration-300 bg-white/5 text-gray-400 group-hover:text-white">
                      <span className="text-lg">{link.icon}</span>
                    </div>
                    <span className="flex-1 font-medium transition-colors duration-300 text-gray-400 group-hover:text-white">
                      {link.label}
                    </span>
                  </div>
                </div>
              </a>
            );
          }

          return (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/admin" || link.to === "/dashboard"}
            onMouseEnter={() => setHoveredLink(link.to)}
            onMouseLeave={() => setHoveredLink(null)}
            className={({ isActive }) =>
              `relative block transition-all duration-300 transform ${
                isVisible ? "translate-x-0" : "-translate-x-10"
              }`
            }
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            {({ isActive }) => (
              <div className="relative group">
                {/* Background Glow */}
                <div
                  className={`absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-0 transition-all duration-300 ${
                    isActive
                      ? "opacity-50"
                      : hoveredLink === link.to
                      ? "opacity-30"
                      : ""
                  }`}
                ></div>

                {/* Main Link */}
                <div
                  className={`relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border border-indigo-500/30"
                      : "hover:bg-white/5 border border-transparent hover:border-white/10"
                  }`}
                >
                  {/* Icon with Animation */}
                  <div
                    className={`relative w-8 h-8 flex items-center justify-center rounded-lg transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
                        : "bg-white/5 text-gray-400 group-hover:text-white"
                    }`}
                  >
                    <span className="text-lg">{link.icon}</span>

                    {/* Icon Glow */}
                    {isActive && (
                      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg blur opacity-50 animate-pulse"></div>
                    )}
                  </div>

                  {/* Label */}
                  <span
                    className={`flex-1 font-medium transition-colors duration-300 ${
                      isActive
                        ? "text-white"
                        : "text-gray-400 group-hover:text-white"
                    }`}
                  >
                    {link.label}
                  </span>

                  {/* Active Indicator */}
                  {isActive && (
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse"></div>
                  )}

                  {/* Hover Arrow */}
                  {hoveredLink === link.to && !isActive && (
                    <svg
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 animate-slide-right"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  )}
                </div>
              </div>
            )}
          </NavLink>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
        <div className="relative bg-white/5 rounded-xl p-4 backdrop-blur-sm">
          {/* Decorative Elements */}
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/10 to-purple-600/10 rounded-xl"></div>

          <div className="relative">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm">⚡</span>
              </div>
              <div>
                <p className="text-xs text-gray-400">Quick Access</p>
                <p className="text-sm text-white font-medium">Need help?</p>
              </div>
            </div>

            <button className="w-full px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs text-gray-400 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group">
              <span>Contact Support</span>
              <svg
                className="w-3 h-3 group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Version Info */}
        <p className="text-center text-xs text-gray-500 mt-4">
          QuizVerse v2.4.0
        </p>
      </div>

      <style>{`
        @keyframes float-particle {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-30px) translateX(20px);
            opacity: 0.8;
          }
        }
        @keyframes slide-right {
          0% {
            opacity: 0;
            transform: translate(-10px, -50%);
          }
          100% {
            opacity: 1;
            transform: translate(0, -50%);
          }
        }
        .animate-float-particle {
          animation: float-particle 8s ease-in-out infinite;
        }
        .animate-slide-right {
          animation: slide-right 0.3s ease-out forwards;
        }
        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </aside>
  );
}
