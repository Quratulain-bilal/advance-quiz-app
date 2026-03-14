import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import api from "../../utils/api";
import StatsCard from "../../components/admin/StatsCard";
import Card from "../../components/common/Card";
import LoadingSpinner from "../../components/common/LoadingSpinner";

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredRow, setHoveredRow] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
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
      .get("/api/admin/dashboard")
      .then((res) => setData(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (loading) return <LoadingSpinner />;
  if (!data)
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-12 text-center">
          <p className="text-gray-400 text-lg">Failed to load dashboard.</p>
        </div>
      </div>
    );

  const getScoreColor = (percentage) => {
    if (percentage >= 80) return "text-green-500";
    if (percentage >= 60) return "text-yellow-500";
    return "text-red-500";
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-[#0a0a0f]">
      {/* Main Content - This will sit next to sidebar */}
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
              Admin Dashboard
            </h1>
            <div className="absolute -bottom-2 left-0 w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></div>
            <p className="text-gray-400 mt-4 text-sm flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Welcome back, Administrator
            </p>
          </div>

          <Link to="/admin/quizzes/new" className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-75 group-hover:opacity-100 transition-all duration-300 animate-pulse"></div>
            <div className="relative flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl overflow-hidden">
              <span className="text-white font-bold tracking-wider">
                + CREATE QUIZ
              </span>
              <svg
                className="w-5 h-5 text-white group-hover:rotate-90 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-700 to-purple-700 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </div>
          </Link>
        </div>

        {/* Stats Cards Grid */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 transform transition-all duration-1000 delay-200 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          {[
            {
              label: "Total Quizzes",
              value: data.total_quizzes,
              icon: "📚",
              bg: "from-indigo-500 to-blue-500",
              change: "+12%",
            },
            {
              label: "Total Students",
              value: data.total_students,
              icon: "👥",
              bg: "from-blue-500 to-cyan-500",
              change: "+8%",
            },
            {
              label: "Completed Attempts",
              value: data.total_attempts,
              icon: "✅",
              bg: "from-green-500 to-emerald-500",
              change: "+23%",
            },
            {
              label: "Avg Score",
              value: `${data.avg_score}%`,
              icon: "📊",
              bg: "from-yellow-500 to-orange-500",
              change: "+5%",
            },
          ].map((stat, index) => (
            <div
              key={index}
              className="group relative transform transition-all duration-500 hover:scale-105 hover:-translate-y-2"
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              {/* Card Glow */}
              <div
                className={`absolute -inset-0.5 bg-gradient-to-r ${stat.bg} rounded-2xl blur opacity-0 group-hover:opacity-50 transition-opacity duration-300`}
              ></div>

              {/* Card */}
              <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 overflow-hidden">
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

                {/* Icon and Change Indicator */}
                <div className="relative flex items-start justify-between mb-4">
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${stat.bg} rounded-xl flex items-center justify-center text-2xl shadow-2xl transform group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300`}
                  >
                    {stat.icon}
                  </div>
                  <span className="text-green-400 text-sm font-medium px-2 py-1 bg-green-500/10 rounded-lg border border-green-500/20">
                    {stat.change}
                  </span>
                </div>

                {/* Value and Label */}
                <div className="relative">
                  <div className="text-3xl font-black text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>

                {/* Progress Bar */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5">
                  <div
                    className={`h-full bg-gradient-to-r ${stat.bg} rounded-full`}
                    style={{ width: `${Math.min(100, parseInt(stat.value))}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Submissions Card */}
        <div
          className={`relative transform transition-all duration-1000 delay-600 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          {/* Card Glow */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur opacity-20 animate-pulse"></div>

          {/* Card */}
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
                          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                        />
                      </svg>
                    </div>
                  </div>
                  <h2 className="text-xl font-bold text-white">
                    Recent Submissions
                  </h2>
                </div>

                {/* Live Indicator */}
                <div className="flex items-center gap-3">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                  </span>
                  <span className="text-sm text-gray-400">Live Updates</span>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="p-8">
              {data.recent_attempts.length === 0 ? (
                <div className="text-center py-12">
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
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                    </div>
                  </div>
                  <p className="text-gray-400 text-lg">No submissions yet</p>
                  <p className="text-gray-500 text-sm mt-2">
                    Student submissions will appear here
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left py-4 px-4 text-xs font-medium text-gray-400 uppercase tracking-wider">
                          Student
                        </th>
                        <th className="text-left py-4 px-4 text-xs font-medium text-gray-400 uppercase tracking-wider">
                          Quiz
                        </th>
                        <th className="text-left py-4 px-4 text-xs font-medium text-gray-400 uppercase tracking-wider">
                          Score
                        </th>
                        <th className="text-left py-4 px-4 text-xs font-medium text-gray-400 uppercase tracking-wider">
                          Date
                        </th>
                        <th className="text-left py-4 px-4 text-xs font-medium text-gray-400 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.recent_attempts.map((attempt, index) => {
                        const percentage =
                          attempt.total_points > 0
                            ? Math.round(
                                (attempt.score / attempt.total_points) * 100
                              )
                            : 0;
                        const scoreColor = getScoreColor(percentage);

                        return (
                          <tr
                            key={attempt.id}
                            className={`group border-b border-white/5 hover:bg-white/5 transition-all duration-300 cursor-pointer`}
                            onMouseEnter={() => setHoveredRow(index)}
                            onMouseLeave={() => setHoveredRow(null)}
                          >
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-3">
                                <div className="relative">
                                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full blur opacity-0 group-hover:opacity-50 transition-opacity"></div>
                                  <div className="relative w-8 h-8 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full flex items-center justify-center border border-white/10">
                                    <span className="text-white text-sm font-bold">
                                      {attempt.student_name
                                        ?.charAt(0)
                                        .toUpperCase()}
                                    </span>
                                  </div>
                                </div>
                                <span className="text-white font-medium">
                                  {attempt.student_name}
                                </span>
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <span className="text-gray-300">
                                {attempt.quiz_title}
                              </span>
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-3">
                                {/* Circular Progress */}
                                <div className="relative w-10 h-10">
                                  <svg className="w-10 h-10 transform -rotate-90">
                                    <circle
                                      cx="20"
                                      cy="20"
                                      r="16"
                                      stroke="currentColor"
                                      strokeWidth="2"
                                      fill="transparent"
                                      className="text-white/10"
                                    />
                                    <circle
                                      cx="20"
                                      cy="20"
                                      r="16"
                                      stroke="currentColor"
                                      strokeWidth="2"
                                      fill="transparent"
                                      strokeDasharray={`${2 * Math.PI * 16}`}
                                      strokeDashoffset={`${
                                        2 *
                                        Math.PI *
                                        16 *
                                        (1 - percentage / 100)
                                      }`}
                                      className={scoreColor}
                                      style={{
                                        transition: "stroke-dashoffset 0.5s",
                                      }}
                                    />
                                  </svg>
                                  <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white">
                                    {percentage}%
                                  </span>
                                </div>
                                <div>
                                  <span className="font-bold text-white">
                                    {attempt.score}
                                  </span>
                                  <span className="text-gray-400 text-sm">
                                    /{attempt.total_points}
                                  </span>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-4">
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
                                <span className="text-sm">
                                  {attempt.completed_at
                                    ? new Date(
                                        attempt.completed_at
                                      ).toLocaleDateString()
                                    : "-"}
                                </span>
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <button className="relative group/btn">
                                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg blur opacity-0 group-hover/btn:opacity-50 transition-opacity"></div>
                                <div className="relative px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-400 hover:text-white transition-colors">
                                  View
                                </div>
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Card Footer */}
            <div className="relative px-8 py-4 bg-white/5 border-t border-white/10">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-400">
                  Showing {data.recent_attempts.length} recent submissions
                </p>
                <Link
                  to="/admin/submissions"
                  className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors group"
                >
                  <span>View All</span>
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
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div
          className={`mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 transform transition-all duration-1000 delay-800 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          {[
            {
              icon: "📊",
              title: "Analytics",
              desc: "View detailed reports",
              color: "from-indigo-500 to-purple-500",
            },
            {
              icon: "👥",
              title: "Manage Students",
              desc: "View and manage students",
              color: "from-purple-500 to-pink-500",
            },
            {
              icon: "⚙️",
              title: "Settings",
              desc: "Configure platform",
              color: "from-pink-500 to-rose-500",
            },
          ].map((action, index) => (
            <button key={index} className="group relative text-left">
              <div
                className={`absolute -inset-0.5 bg-gradient-to-r ${action.color} rounded-xl blur opacity-0 group-hover:opacity-50 transition-opacity`}
              ></div>
              <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-6 overflow-hidden">
                <div className="text-3xl mb-3 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  {action.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-1">
                  {action.title}
                </h3>
                <p className="text-sm text-gray-400">{action.desc}</p>

                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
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
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </button>
          ))}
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
