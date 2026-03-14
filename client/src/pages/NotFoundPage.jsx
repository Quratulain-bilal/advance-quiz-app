import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

export default function NotFoundPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef(null);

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

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-4 overflow-hidden"
    >
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#1a1a2e] to-[#16213e]">
          {/* Grid Pattern */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(rgba(99,102,241,0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(168,85,247,0.1) 1px, transparent 1px)
              `,
              backgroundSize: "40px 40px",
              transform: `perspective(500px) rotateX(60deg) translateY(${mousePosition.y}px)`,
            }}
          />

          {/* Floating Orbs */}
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full blur-3xl animate-float-slow"
              style={{
                width: `${400 + i * 200}px`,
                height: `${400 + i * 200}px`,
                background: `radial-gradient(circle at 30% 30%, 
                  ${i === 0 ? "#4f46e5" : i === 1 ? "#8b5cf6" : "#ec4899"}, 
                  transparent 70%)`,
                top: `${20 + i * 15}%`,
                left: `${10 + i * 20}%`,
                opacity: 0.1 + i * 0.03,
                transform: `translate(${mousePosition.x * (i + 1)}px, ${
                  mousePosition.y * (i + 1)
                }px)`,
              }}
            />
          ))}

          {/* Floating Particles */}
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-white/10 rounded-full animate-float-particle"
              style={{
                width: `${Math.random() * 6 + 2}px`,
                height: `${Math.random() * 6 + 2}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.3,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-2xl w-full">
        {/* Floating Numbers in Background */}
        <div className="absolute inset-0 overflow-hidden">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((num, i) => (
            <div
              key={i}
              className="absolute text-8xl font-black text-white/5 animate-float-number"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                transform: `rotate(${Math.random() * 360}deg)`,
                animationDelay: `${i * 0.5}s`,
                fontSize: `${Math.random() * 100 + 50}px`,
              }}
            >
              {num}
            </div>
          ))}
        </div>

        {/* Main Card */}
        <div
          className={`relative transform transition-all duration-1000 ${
            isVisible
              ? "translate-y-0 opacity-100 scale-100"
              : "translate-y-10 opacity-0 scale-95"
          }`}
          style={{
            transform: `perspective(1000px) rotateX(${
              mousePosition.y * 0.1
            }deg) rotateY(${mousePosition.x * 0.1}deg)`,
          }}
        >
          {/* Glow Effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl blur-2xl opacity-30 animate-pulse"></div>

          {/* Card */}
          <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-bl-full"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-purple-500/20 to-pink-500/20 rounded-tr-full"></div>

            {/* Content */}
            <div className="relative p-12 text-center">
              {/* Animated 404 */}
              <div className="relative mb-8">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur-3xl opacity-30 animate-pulse"></div>
                <div className="relative flex items-center justify-center gap-4">
                  {["4", "0", "4"].map((digit, index) => (
                    <div
                      key={index}
                      className="relative group"
                      style={{
                        animation: `float-digit ${
                          2 + index * 0.2
                        }s ease-in-out infinite`,
                        animationDelay: `${index * 0.2}s`,
                      }}
                    >
                      <span className="text-9xl md:text-[12rem] font-black bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                        {digit}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Error Message */}
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Page Not Found
              </h2>

              <p className="text-gray-400 text-lg mb-8 max-w-md mx-auto leading-relaxed">
                The page you're looking for doesn't exist or has been moved to
                another dimension.
              </p>

              {/* Search Suggestions */}
              <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
                <span className="text-sm text-gray-500">Try:</span>
                <Link
                  to="/"
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-indigo-400 hover:text-white hover:border-indigo-500/30 transition-all duration-300"
                >
                  Homepage
                </Link>
                <Link
                  to="/quizzes"
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-indigo-400 hover:text-white hover:border-indigo-500/30 transition-all duration-300"
                >
                  Browse Quizzes
                </Link>
                <Link
                  to="/dashboard"
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-indigo-400 hover:text-white hover:border-indigo-500/30 transition-all duration-300"
                >
                  Dashboard
                </Link>
              </div>

              {/* Home Button */}
              <Link to="/" className="relative group inline-block">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-75 group-hover:opacity-100 transition-all duration-300 animate-pulse"></div>
                <div className="relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-700 to-purple-700 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                  <div className="relative flex items-center gap-3">
                    <svg
                      className="w-5 h-5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                      />
                    </svg>
                    <span className="text-white font-bold text-lg">
                      Go Back Home
                    </span>
                    <svg
                      className="w-5 h-5 text-white/70 group-hover:translate-x-1 transition-transform"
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
                </div>
              </Link>

              {/* Fun Fact */}
              <p className="text-xs text-gray-500 mt-8">
                ⚡ Fun fact: This page has been visited 404 times today
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(30px, -30px) rotate(5deg); }
          66% { transform: translate(-30px, 30px) rotate(-5deg); }
        }
        @keyframes float-particle {
          0% {
            transform: translateY(0) translateX(0) rotate(0deg);
            opacity: 0.1;
          }
          25% {
            transform: translateY(-50px) translateX(30px) rotate(90deg);
            opacity: 0.3;
          }
          75% {
            transform: translateY(50px) translateX(-30px) rotate(270deg);
            opacity: 0.2;
          }
          100% {
            transform: translateY(0) translateX(0) rotate(360deg);
            opacity: 0.1;
          }
        }
        @keyframes float-digit {
          0%, 100% {
            transform: translateY(0) scale(1);
          }
          50% {
            transform: translateY(-20px) scale(1.1);
          }
        }
        .animate-float-slow {
          animation: float-slow 15s ease-in-out infinite;
        }
        .animate-float-particle {
          animation: float-particle 12s linear infinite;
        }
        .animate-float-number {
          animation: float-digit 8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
