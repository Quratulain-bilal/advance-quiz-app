import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../utils/api";
import Card from "../../components/common/Card";
import Badge from "../../components/common/Badge";
import LoadingSpinner from "../../components/common/LoadingSpinner";

export default function StudentDetailPage() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [selectedAttempt, setSelectedAttempt] = useState(null);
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
      .get(`/api/admin/students/${id}/results`)
      .then((res) => setData(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (!data)
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-12 text-center">
          <p className="text-gray-400 text-lg">Student not found.</p>
        </div>
      </div>
    );

  const { student, attempts } = data;
  const completed = attempts.filter(
    (a) => a.status === "completed" || a.status === "timed_out"
  );
  const avgScore =
    completed.length > 0
      ? Math.round(
          completed.reduce(
            (s, a) =>
              s + (a.total_points > 0 ? (a.score / a.total_points) * 100 : 0),
            0
          ) / completed.length
        )
      : 0;

  const getScoreColor = (percentage) => {
    if (percentage >= 70) return "text-green-500";
    if (percentage >= 50) return "text-yellow-500";
    return "text-red-500";
  };

  const getStatusBadgeColor = (status, percentage) => {
    if (status === "in_progress")
      return "bg-blue-500/20 text-blue-400 border-blue-500/30";
    if (status === "timed_out")
      return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
    if (percentage >= 70)
      return "bg-green-500/20 text-green-400 border-green-500/30";
    if (percentage >= 50)
      return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
    return "bg-red-500/20 text-red-400 border-red-500/30";
  };

  const getStatusText = (status, percentage) => {
    if (status === "in_progress") return "In Progress";
    if (status === "timed_out") return "Timed Out";
    if (percentage >= 70) return "Passed";
    if (percentage >= 50) return "Average";
    return "Failed";
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-[#0a0a0f]">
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
        {/* Back Link */}
        <div
          className={`transform transition-all duration-1000 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "-translate-y-10 opacity-0"
          }`}
        >
          <Link
            to="/admin/students"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors group mb-6"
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
            <span>Back to Students</span>
          </Link>
        </div>

        {/* Student Profile Card */}
        <div
          className={`transform transition-all duration-1000 delay-200 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="relative group mb-8">
            {/* Card Glow */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity animate-pulse"></div>

            {/* Card */}
            <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                    backgroundSize: "20px 20px",
                  }}
                ></div>
              </div>

              <div className="relative p-8">
                <div className="flex items-center gap-6">
                  {/* Avatar */}
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
                    {student.avatar ? (
                      <img
                        src={student.avatar}
                        alt=""
                        className="relative w-20 h-20 rounded-full border-4 border-white/10"
                      />
                    ) : (
                      <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-black text-3xl border-4 border-white/10">
                        {student.name?.charAt(0)}
                      </div>
                    )}

                    {/* Online Status */}
                    <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-[#0a0a0f]">
                      <span className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75"></span>
                    </div>
                  </div>

                  {/* Student Info */}
                  <div className="flex-1">
                    <h1 className="text-3xl font-black bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                      {student.name}
                    </h1>
                    <div className="flex items-center gap-4">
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
                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                        <span className="text-sm">{student.email}</span>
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
                            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                          />
                        </svg>
                        <span className="text-sm">
                          {attempts.length} Attempts
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Average Score */}
                  <div className="text-right">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur opacity-20"></div>
                      <div className="relative bg-white/5 border border-white/10 rounded-2xl p-4">
                        <p className="text-sm text-gray-400 mb-1">
                          Average Score
                        </p>
                        <div className="flex items-center gap-3">
                          <div className="relative w-16 h-16">
                            <svg className="w-16 h-16 transform -rotate-90">
                              <circle
                                cx="32"
                                cy="32"
                                r="28"
                                stroke="currentColor"
                                strokeWidth="4"
                                fill="transparent"
                                className="text-white/10"
                              />
                              <circle
                                cx="32"
                                cy="32"
                                r="28"
                                stroke="currentColor"
                                strokeWidth="4"
                                fill="transparent"
                                strokeDasharray={`${2 * Math.PI * 28}`}
                                strokeDashoffset={`${
                                  2 * Math.PI * 28 * (1 - avgScore / 100)
                                }`}
                                className={
                                  avgScore >= 70
                                    ? "text-green-500"
                                    : avgScore >= 50
                                    ? "text-yellow-500"
                                    : "text-red-500"
                                }
                                style={{ transition: "stroke-dashoffset 0.5s" }}
                              />
                            </svg>
                            <span className="absolute inset-0 flex items-center justify-center text-2xl font-black text-white">
                              {avgScore}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quiz Attempts Section */}
        <div
          className={`transform transition-all duration-1000 delay-400 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">
              Quiz Attempts{" "}
              <span className="text-gray-400 text-sm ml-2">
                ({attempts.length})
              </span>
            </h2>

            {/* Filter Chips */}
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 bg-indigo-500/20 border border-indigo-500/30 rounded-lg text-xs text-indigo-400 hover:bg-indigo-500/30 transition-colors">
                All
              </button>
              <button className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs text-gray-400 hover:text-white transition-colors">
                Completed
              </button>
              <button className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs text-gray-400 hover:text-white transition-colors">
                In Progress
              </button>
            </div>
          </div>

          {attempts.length === 0 ? (
            <div className="text-center py-16">
              <div className="relative w-32 h-32 mx-auto mb-6">
                <div className="absolute inset-0 bg-indigo-500/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="relative w-full h-full bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-full flex items-center justify-center border border-white/10">
                  <svg
                    className="w-16 h-16 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-gray-400 text-lg">No quiz attempts yet</p>
              <p className="text-gray-500 text-sm mt-2">
                Student hasn't taken any quizzes
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {attempts.map((attempt, index) => {
                const pct =
                  attempt.total_points > 0
                    ? Math.round((attempt.score / attempt.total_points) * 100)
                    : 0;
                const scoreColor = getScoreColor(pct);
                const badgeColor = getStatusBadgeColor(attempt.status, pct);
                const statusText = getStatusText(attempt.status, pct);

                return (
                  <div
                    key={attempt.id}
                    className={`group relative transform transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 cursor-pointer ${
                      selectedAttempt === index ? "scale-[1.02]" : ""
                    }`}
                    onMouseEnter={() => setSelectedAttempt(index)}
                    onMouseLeave={() => setSelectedAttempt(null)}
                    style={{
                      transitionDelay: `${index * 100}ms`,
                    }}
                  >
                    {/* Card Glow */}
                    <div
                      className={`absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity ${
                        selectedAttempt === index ? "opacity-30" : ""
                      }`}
                    ></div>

                    {/* Card */}
                    <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                      {/* Progress Bar */}
                      <div className="absolute top-0 left-0 right-0 h-1 bg-white/5">
                        <div
                          className={`h-full bg-gradient-to-r ${
                            pct >= 70
                              ? "from-green-500 to-emerald-500"
                              : pct >= 50
                              ? "from-yellow-500 to-orange-500"
                              : "from-red-500 to-pink-500"
                          } rounded-full`}
                          style={{ width: `${pct}%` }}
                        ></div>
                      </div>

                      <div className="relative p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-bold text-white">
                                {attempt.quiz_title}
                              </h3>
                              <span
                                className={`px-2 py-0.5 text-xs font-medium rounded-lg border ${badgeColor}`}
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

                          <div className="flex items-center gap-6">
                            {/* Score */}
                            <div className="text-right">
                              <div className="flex items-center gap-2">
                                <span className="text-2xl font-black text-white">
                                  {attempt.score}
                                </span>
                                <span className="text-gray-400">
                                  /{attempt.total_points}
                                </span>
                              </div>
                              <p
                                className={`text-sm font-medium ${scoreColor}`}
                              >
                                {pct}% Overall
                              </p>
                            </div>

                            {/* Circular Progress */}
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

                            {/* View Details Button */}
                            <button className="relative group/btn">
                              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg blur opacity-0 group-hover/btn:opacity-50 transition-opacity"></div>
                              <div className="relative px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                                <span>Details</span>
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
                                    d="M9 5l7 7-7 7"
                                  />
                                </svg>
                              </div>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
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
