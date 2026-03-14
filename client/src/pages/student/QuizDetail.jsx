import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../utils/api";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import Badge from "../../components/common/Badge";
import LoadingSpinner from "../../components/common/LoadingSpinner";

export default function QuizDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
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
      .get(`/api/quizzes/${id}`)
      .then((res) => setQuiz(res.data))
      .catch(() => navigate("/quizzes"))
      .finally(() => setLoading(false));

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [id, navigate]);

  const handleStart = async () => {
    setStarting(true);
    try {
      await api.post("/api/attempts/start", { quiz_id: id });
      navigate(`/quizzes/${id}/take`);
    } catch {
      setStarting(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!quiz) return null;

  const timerInfo = {
    none: "No time limit",
    per_quiz: `${quiz.time_limit} minutes for entire quiz`,
    per_question: `${quiz.time_limit} seconds per question`,
  };

  const totalPoints =
    quiz.questions?.reduce((s, q) => s + (q.points || 0), 0) || 0;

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
      <div className="relative z-10 p-6 max-w-3xl mx-auto">
        {/* Header with Back Button */}
        <div
          className={`flex items-center gap-4 mb-8 transform transition-all duration-1000 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "-translate-y-10 opacity-0"
          }`}
        >
          <button
            onClick={() => navigate("/quizzes")}
            className="relative group"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-0 group-hover:opacity-50 transition-opacity"></div>
            <div className="relative w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-gray-400 group-hover:text-white transition-colors">
              <svg
                className="w-5 h-5"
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
            </div>
          </button>

          <div className="relative">
            <h1 className="text-3xl font-black bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Quiz Details
            </h1>
            <div className="absolute -bottom-2 left-0 w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></div>
          </div>
        </div>

        {/* Quiz Detail Card */}
        <div
          className={`relative transform transition-all duration-1000 delay-200 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
          style={{
            transform: `perspective(1000px) rotateX(${
              mousePosition.y * 0.1
            }deg) rotateY(${mousePosition.x * 0.1}deg)`,
          }}
        >
          <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur opacity-20 animate-pulse"></div>

          <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
            {/* Card Header with Quiz Info */}
            <div className="relative px-8 pt-8 pb-4">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="absolute inset-0 bg-indigo-500 rounded-xl blur opacity-50 animate-pulse"></div>
                    <div className="relative w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                      <svg
                        className="w-7 h-7 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                        />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <Badge color="indigo">{quiz.subject}</Badge>
                    <h2 className="text-2xl font-bold text-white mt-2">
                      {quiz.title}
                    </h2>
                  </div>
                </div>

                {quiz.timer_type !== "none" && (
                  <div className="px-4 py-2 bg-yellow-500/10 border border-yellow-500/30 rounded-xl">
                    <p className="text-sm text-yellow-400 flex items-center gap-2">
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
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      {timerInfo[quiz.timer_type]}
                    </p>
                  </div>
                )}
              </div>

              <p className="text-gray-400 leading-relaxed">
                {quiz.description}
              </p>
            </div>

            {/* Stats Grid */}
            <div className="px-8 py-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-0 group-hover:opacity-30 transition-opacity"></div>
                  <div className="relative bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                    <div className="text-2xl mb-1 text-indigo-400">📝</div>
                    <div className="text-2xl font-bold text-white">
                      {quiz.question_count}
                    </div>
                    <div className="text-xs text-gray-400">Questions</div>
                  </div>
                </div>

                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl blur opacity-0 group-hover:opacity-30 transition-opacity"></div>
                  <div className="relative bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                    <div className="text-2xl mb-1 text-purple-400">👤</div>
                    <div className="text-2xl font-bold text-white">
                      {quiz.creator_name}
                    </div>
                    <div className="text-xs text-gray-400">Created by</div>
                  </div>
                </div>

                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl blur opacity-0 group-hover:opacity-30 transition-opacity"></div>
                  <div className="relative bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                    <div className="text-2xl mb-1 text-pink-400">⏱️</div>
                    <div className="text-2xl font-bold text-white capitalize">
                      {quiz.timer_type.replace("_", " ")}
                    </div>
                    <div className="text-xs text-gray-400">Timer</div>
                  </div>
                </div>

                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl blur opacity-0 group-hover:opacity-30 transition-opacity"></div>
                  <div className="relative bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                    <div className="text-2xl mb-1 text-orange-400">🏆</div>
                    <div className="text-2xl font-bold text-white">
                      {totalPoints}
                    </div>
                    <div className="text-xs text-gray-400">Total Points</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions Preview (if any) */}
            {quiz.questions && quiz.questions.length > 0 && (
              <div className="px-8 py-6 border-t border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <span>Questions Preview</span>
                  <span className="text-xs text-gray-400">
                    (First 3 questions)
                  </span>
                </h3>
                <div className="space-y-3">
                  {quiz.questions.slice(0, 3).map((q, idx) => (
                    <div
                      key={idx}
                      className="bg-white/5 border border-white/10 rounded-xl p-3"
                    >
                      <p className="text-sm text-white">
                        {idx + 1}. {q.question_text}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {q.points} points
                      </p>
                    </div>
                  ))}
                  {quiz.questions.length > 3 && (
                    <p className="text-sm text-gray-400 text-center">
                      +{quiz.questions.length - 3} more questions
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Start Button */}
            <div className="px-8 pb-8">
              <button
                onClick={handleStart}
                disabled={starting || quiz.question_count === 0}
                className="relative w-full group"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-75 group-hover:opacity-100 transition-all duration-300 animate-pulse"></div>
                <div className="relative py-5 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-700 to-purple-700 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                  <div className="relative flex items-center justify-center gap-3">
                    {starting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span className="text-white font-bold text-lg">
                          STARTING...
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="text-white font-bold text-lg">
                          START QUIZ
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

              {quiz.question_count === 0 && (
                <p className="text-sm text-red-400 text-center mt-3 flex items-center justify-center gap-2">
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
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  This quiz has no questions yet.
                </p>
              )}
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
        .animate-float-slow {
          animation: float-slow 15s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
