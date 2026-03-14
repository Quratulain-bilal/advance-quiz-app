import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import NotificationBell from "../common/NotificationBell";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/10"
          : "bg-[#0a0a0f] border-b border-white/5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between h-16 transform transition-all duration-1000 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "-translate-y-10 opacity-0"
          }`}
        >
          {/* Logo */}
          <Link
            to={
              user?.role === "teacher" || user?.role === "admin"
                ? "/admin"
                : "/dashboard"
            }
            className="relative group"
          >
            <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg blur opacity-0 group-hover:opacity-50 transition-opacity"></div>
            <div className="relative flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-lg">QZ</span>
              </div>
              <span className="text-xl font-black bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                QuizVerse
              </span>
            </div>
          </Link>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {user ? (
              <>
                {/* Notification Bell */}
                <NotificationBell />

                {/* User Menu */}
                <div className="relative group">
                  <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-0 group-hover:opacity-50 transition-opacity"></div>
                  <div className="relative flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-3 py-2">
                    {/* User Avatar */}
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full blur opacity-0 group-hover:opacity-50 transition-opacity"></div>
                      {user.avatar ? (
                        <img
                          src={user.avatar}
                          alt=""
                          className="relative w-8 h-8 rounded-full border-2 border-white/10"
                        />
                      ) : (
                        <div className="relative w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm border-2 border-white/10">
                          {user.name?.charAt(0).toUpperCase()}
                        </div>
                      )}
                      {/* Online Status */}
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#0a0a0f]">
                        <span className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75"></span>
                      </span>
                    </div>

                    {/* User Info */}
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-white">
                        {user.name}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs px-2 py-0.5 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-indigo-400 rounded-full border border-indigo-500/30 capitalize">
                          {user.role}
                        </span>
                      </div>
                    </div>

                    {/* Dropdown Arrow */}
                    <svg
                      className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>

                  {/* Dropdown Menu (can be expanded later) */}
                  <div className="absolute right-0 mt-2 w-48 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <div className="p-2">
                      <Link
                        to={user?.role === "teacher" || user?.role === "admin" ? "/admin/profile" : "/profile"}
                        className="block px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                      >
                        Profile
                      </Link>
                      <Link
                        to={user?.role === "teacher" || user?.role === "admin" ? "/admin/settings" : "/settings"}
                        className="block px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                      >
                        Settings
                      </Link>
                      <div className="border-t border-white/10 my-2"></div>
                      <button
                        onClick={logout}
                        className="w-full text-left px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-white/5 rounded-lg transition-colors"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              /* Auth Buttons */
              <div className="flex items-center gap-3">
                <Link to="/login" className="relative group px-4 py-2">
                  <span className="relative z-10 text-sm text-gray-400 group-hover:text-white transition-colors">
                    Student Login
                  </span>
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-indigo-400 to-purple-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                </Link>

                <Link to="/admin/login" className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg blur opacity-0 group-hover:opacity-75 transition-opacity"></div>
                  <div className="relative px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-indigo-400 group-hover:text-white transition-colors">
                    Teacher Login
                  </div>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Progress Bar (shows on scroll) */}
      {isScrolled && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
          <div
            className="h-full bg-white/20 animate-progress"
            style={{ width: "30%" }}
          ></div>
        </div>
      )}

      <style>{`
        @keyframes progress {
          0% { width: 0%; }
          50% { width: 70%; }
          100% { width: 100%; }
        }
        .animate-progress {
          animation: progress 2s ease-in-out infinite;
        }
      `}</style>
    </nav>
  );
}
