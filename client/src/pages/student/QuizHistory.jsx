import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import api from "../../utils/api";
import Card from "../../components/common/Card";
import Badge from "../../components/common/Badge";
import LoadingSpinner from "../../components/common/LoadingSpinner";

export default function QuizHistoryPage() {
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    setIsVisible(true);

    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 10,
        y: (e.clientY / window.innerHeight - 0.5) * 10,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    api
      .get("/api/attempts/history")
      .then((res) => setAttempts(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (loading) return <LoadingSpinner />;

  const getScoreColor = (percentage) => {
    if (percentage >= 70) return "text-green-500";
    if (percentage >= 50) return "text-yellow-500";
    return "text-red-500";
  };

  const getStatusBadge = (status, percentage) => {
    if (status === "in_progress")
      return "bg-blue-500/20 text-blue-400 border border-blue-500/30";
    if (status === "timed_out")
      return "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30";
    if (percentage >= 70)
      return "bg-green-500/20 text-green-400 border border-green-500/30";
    if (percentage >= 50)
      return "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30";
    return "bg-red-500/20 text-red-400 border border-red-500/30";
  };

  const getStatusText = (status, percentage) => {
    if (status === "in_progress") return "In Progress";
    if (status === "timed_out") return "Timed Out";
    if (percentage >= 70) return "Passed";
    if (percentage >= 50) return "Average";
    return "Failed";
  };

  const totalAttempts = attempts.length;
  const completedAttempts = attempts.filter(
    (a) => a.status === "completed" || a.status === "timed_out"
  ).length;
  const averageScore =
    completedAttempts > 0
      ? Math.round(
          attempts.reduce(
            (sum, a) =>
              sum + (a.total_points > 0 ? (a.score / a.total_points) * 100 : 0),
            0
          ) / completedAttempts
        )
      : 0;

  return (
    <div ref={containerRef} className="relative min-h-full bg-[#0a0a0f] rounded-2xl overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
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
                right: `${10 + i * 10}%`,
                opacity: 0.1 + i * 0.03,
                transform: `translate(${mousePosition.x * (i + 1)}px, ${
                  mousePosition.y * (i + 1)
                }px)`,
              }}
            />
          ))}

          {/* Floating Particles */}
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-white/20 rounded-full animate-pulse"
              style={{
                width: `${Math.random() * 4 + 1}px`,
                height: `${Math.random() * 4 + 1}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.3,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 p-6">
        {/* Header Section */}
        <div
          className={`flex items-center justify-between mb-8 transform transition-all duration-1000 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "-translate-y-10 opacity-0"
          }`}
        >
          <div className="relative">
            <h1 className="text-4xl font-black bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Quiz History
            </h1>
            <div className="absolute -bottom-2 left-0 w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></div>
            <p className="text-gray-400 mt-4 text-sm flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Track your quiz performance over time
            </p>
          </div>

          {/* Stats Summary */}
          <div className="flex items-center gap-3">
            <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl">
              <span className="text-xs text-gray-400">Total</span>
              <p className="text-lg font-bold text-white">{totalAttempts}</p>
            </div>
            <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl">
              <span className="text-xs text-gray-400">Completed</span>
              <p className="text-lg font-bold text-white">
                {completedAttempts}
              </p>
            </div>
            <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl">
              <span className="text-xs text-gray-400">Avg Score</span>
              <p
                className={`text-lg font-bold ${
                  averageScore >= 70
                    ? "text-green-500"
                    : averageScore >= 50
                    ? "text-yellow-500"
                    : "text-red-500"
                }`}
              >
                {averageScore}%
              </p>
            </div>
          </div>
        </div>

        {/* History List */}
        {attempts.length === 0 ? (
          <div
            className={`relative transform transition-all duration-1000 delay-200 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur opacity-20 animate-pulse"></div>

            <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
              <div className="p-12 text-center">
                <div className="relative w-24 h-24 mx-auto mb-4">
                  <div className="absolute inset-0 bg-indigo-500/20 rounded-full blur-2xl animate-pulse"></div>
                  <div className="relative w-full h-full bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-full flex items-center justify-center border border-white/10">
                    <svg
                      className="w-12 h-12 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  No Quiz Attempts Yet
                </h3>
                <p className="text-gray-400 mb-6">
                  Start taking quizzes to see your history here
                </p>
                <Link
                  to="/quizzes"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl text-white font-medium hover:shadow-lg hover:shadow-indigo-500/50 transition-all duration-300"
                >
                  <span>Browse Quizzes</span>
                  <svg
                    className="w-4 h-4"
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
              </div>
            </div>
          </div>
        ) : (
          <div
            className={`relative transform transition-all duration-1000 delay-200 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur opacity-20 animate-pulse"></div>

            <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
              {/* Card Header */}
              <div className="relative px-8 py-6 border-b border-white/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="absolute inset-0 bg-indigo-500 rounded-lg blur opacity-50 animate-pulse"></div>
                      <div className="relative w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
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
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>
                    </div>
                    <h2 className="text-xl font-bold text-white">
                      Attempt History
                    </h2>
                  </div>

                  {/* Live Indicator */}
                  <div className="flex items-center gap-3">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                    </span>
                    <span className="text-sm text-gray-400">
                      {attempts.length} attempts
                    </span>
                  </div>
                </div>
              </div>

              {/* Attempts List */}
              <div className="p-8">
                <div className="space-y-4">
                  {attempts.map((attempt, index) => {
                    const pct =
                      attempt.total_points > 0
                        ? Math.round(
                            (attempt.score / attempt.total_points) * 100
                          )
                        : 0;
                    const scoreColor = getScoreColor(pct);
                    const badgeColor = getStatusBadge(attempt.status, pct);
                    const statusText = getStatusText(attempt.status, pct);

                    return (
                      <div
                        key={attempt.id}
                        className={`group relative transform transition-all duration-300 hover:-translate-y-1 ${
                          hoveredItem === index ? "scale-[1.02]" : ""
                        }`}
                        onMouseEnter={() => setHoveredItem(index)}
                        onMouseLeave={() => setHoveredItem(null)}
                      >
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity"></div>

                        <div className="relative bg-white/5 border border-white/10 rounded-2xl p-5">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="text-lg font-semibold text-white">
                                  {attempt.quiz_title}
                                </h3>
                                <span
                                  className={`px-2 py-1 text-xs font-medium rounded-lg ${badgeColor}`}
                                >
                                  {statusText}
                                </span>
                              </div>

                              <div className="flex items-center gap-4 text-sm">
                                <div className="flex items-center gap-2 text-gray-400">
                                  <svg
                                    className="w-4 h-4"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l5 5a2 2 0 01.586 1.414V19a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2z"
                                    />
                                  </svg>
                                  <span>{attempt.subject}</span>
                                </div>
                                <div className="w-px h-4 bg-white/10"></div>
                                <div className="flex items-center gap-2 text-gray-400">
                                  <svg
                                    className="w-4 h-4"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                    />
                                  </svg>
                                  <span>
                                    {new Date(
                                      attempt.started_at
                                    ).toLocaleDateString()}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {attempt.status === "completed" ||
                            attempt.status === "timed_out" ? (
                              <div className="flex items-center gap-4">
                                {/* Score with Circular Progress */}
                                <div className="relative w-14 h-14">
                                  <svg className="w-14 h-14 transform -rotate-90">
                                    <circle
                                      cx="28"
                                      cy="28"
                                      r="24"
                                      stroke="currentColor"
                                      strokeWidth="3"
                                      fill="transparent"
                                      className="text-white/10"
                                    />
                                    <circle
                                      cx="28"
                                      cy="28"
                                      r="24"
                                      stroke="currentColor"
                                      strokeWidth="3"
                                      fill="transparent"
                                      strokeDasharray={`${2 * Math.PI * 24}`}
                                      strokeDashoffset={`${
                                        2 * Math.PI * 24 * (1 - pct / 100)
                                      }`}
                                      className={scoreColor}
                                      style={{
                                        transition: "stroke-dashoffset 0.5s",
                                      }}
                                    />
                                  </svg>
                                  <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white">
                                    {pct}%
                                  </span>
                                </div>

                                <div className="text-right">
                                  <p className="text-xl font-bold text-white">
                                    {attempt.score}
                                  </p>
                                  <p className="text-xs text-gray-400">
                                    /{attempt.total_points}
                                  </p>
                                </div>

                                <Link
                                  to={`/quizzes/${attempt.quiz_id}/results/${attempt.id}`}
                                  className="relative group/btn"
                                >
                                  <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg blur opacity-0 group-hover/btn:opacity-50 transition-opacity"></div>
                                  <div className="relative px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-indigo-400 hover:text-white transition-colors flex items-center gap-1">
                                    <span>View</span>
                                    <svg
                                      className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform"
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
                                  </div>
                                </Link>
                              </div>
                            ) : (
                              <div className="flex items-center gap-4">
                                <Badge color="yellow">In Progress</Badge>
                                <Link
                                  to={`/quizzes/${attempt.quiz_id}/take`}
                                  className="relative group/btn"
                                >
                                  <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg blur opacity-0 group-hover/btn:opacity-50 transition-opacity"></div>
                                  <div className="relative px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-indigo-400 hover:text-white transition-colors flex items-center gap-1">
                                    <span>Continue</span>
                                    <svg
                                      className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform"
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
                                  </div>
                                </Link>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-8 py-4 bg-white/5 border-t border-white/10">
                <div className="flex items-center justify-between text-sm">
                  <p className="text-gray-400">
                    Showing all{" "}
                    <span className="text-white font-semibold">
                      {attempts.length}
                    </span>{" "}
                    attempts
                  </p>
                  <Link
                    to="/quizzes"
                    className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors group"
                  >
                    <span>Browse More Quizzes</span>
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
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(30px, -30px) rotate(5deg); }
          66% { transform: translate(-30px, 30px) rotate(-5deg); }
        }
        .animate-float-slow {
          animation: float-slow 15s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
