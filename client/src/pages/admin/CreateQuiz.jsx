import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../utils/api";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import QuizForm from "../../components/admin/QuizForm";
import QuestionForm from "../../components/admin/QuestionForm";

export default function CreateQuizPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [quizData, setQuizData] = useState(null);
  const [quizId, setQuizId] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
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
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleQuizSubmit = async (data) => {
    setSaving(true);
    setError("");
    try {
      const res = await api.post("/api/quizzes", data);
      setQuizData(data);
      setQuizId(res.data.id);
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to create quiz");
    } finally {
      setSaving(false);
    }
  };

  const handleSaveQuestions = async () => {
    if (questions.length === 0) {
      setError("Add at least one question");
      return;
    }

    const invalid = questions.find(
      (q) => !q.question_text || !q.correct_answer
    );
    if (invalid) {
      setError("All questions must have text and a correct answer");
      return;
    }

    setSaving(true);
    setError("");
    try {
      await api.post("/api/questions/bulk", { quiz_id: quizId, questions });
      setStep(3);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to save questions");
    } finally {
      setSaving(false);
    }
  };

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
        {/* Header */}
        <div
          className={`mb-8 transform transition-all duration-1000 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "-translate-y-10 opacity-0"
          }`}
        >
          <h1 className="text-4xl font-white bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Create New Quiz
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mt-2"></div>
        </div>

        {/* Step Indicator */}
        <div
          className={`flex items-center justify-between mb-8 transform transition-all duration-1000 delay-200 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          {[
            { number: 1, label: "Quiz Details", icon: "📝" },
            { number: 2, label: "Add Questions", icon: "❓" },
            { number: 3, label: "Published", icon: "🚀" },
          ].map((item, i) => (
            <div key={item.number} className="flex items-center flex-1">
              <div className="relative group">
                {/* Step Circle */}
                <div
                  className={`relative w-12 h-12 rounded-2xl flex items-center justify-center transform transition-all duration-300 ${
                    step > item.number
                      ? "bg-gradient-to-r from-green-500 to-emerald-500"
                      : step === item.number
                      ? "bg-gradient-to-r from-indigo-500 to-purple-500 scale-110"
                      : "bg-white/5 border border-white/10"
                  }`}
                >
                  {step > item.number ? (
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  ) : (
                    <span
                      className={`text-lg ${
                        step === item.number ? "text-white" : "text-gray-400"
                      }`}
                    >
                      {item.icon}
                    </span>
                  )}

                  {/* Step Glow */}
                  {step === item.number && (
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur opacity-50 animate-pulse"></div>
                  )}
                </div>

                {/* Step Label */}
                <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap">
                  <span
                    className={`text-xs font-medium ${
                      step === item.number ? "text-white" : "text-gray-500"
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
              </div>

              {/* Connector Line */}
              {i < 2 && (
                <div className="flex-1 mx-4">
                  <div
                    className={`h-0.5 rounded-full ${
                      step > item.number + 1
                        ? "bg-gradient-to-r from-green-500 to-emerald-500"
                        : step > item.number
                        ? "bg-gradient-to-r from-indigo-500 to-purple-500"
                        : "bg-white/10"
                    }`}
                  ></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 transform transition-all duration-500 animate-shake">
            <div className="relative">
              <div className="absolute -inset-0.5 bg-red-500 rounded-2xl blur opacity-20"></div>
              <div className="relative bg-red-500/10 border border-red-500/30 rounded-2xl px-6 py-4">
                <p className="text-red-400 text-sm flex items-center gap-2">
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
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {error}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 1: Quiz Details */}
        {step === 1 && (
          <div
            className={`transform transition-all duration-1000 delay-400 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <div className="relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur opacity-20 animate-pulse"></div>
              <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
                <div className="relative px-8 py-6 border-b border-white/10">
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
                            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                          />
                        </svg>
                      </div>
                    </div>
                    <h2 className="text-xl font-bold text-white">
                      Quiz Details
                    </h2>
                  </div>
                </div>

                <div className="p-8">
                  <QuizForm
                    onSubmit={handleQuizSubmit}
                    submitLabel={saving ? "Creating..." : "Next: Add Questions"}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Add Questions */}
        {step === 2 && (
          <div
            className={`transform transition-all duration-1000 delay-400 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            {/* Quiz Summary Card */}
            <div className="mb-6">
              <div className="relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl blur opacity-20 animate-pulse"></div>
                <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div className="absolute inset-0 bg-purple-500 rounded-xl blur opacity-50 animate-pulse"></div>
                        <div className="relative w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                          <span className="text-white text-2xl">📋</span>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {quizData?.title}
                        </h3>
                        <div className="flex items-center gap-3 mt-1">
                          <Badge color="purple">{quizData?.subject}</Badge>
                          <span className="text-sm text-gray-400">
                            {questions.length}{" "}
                            {questions.length === 1 ? "question" : "questions"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions Form */}
            <div className="relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl blur opacity-20 animate-pulse"></div>
              <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
                <div className="relative px-8 py-6 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="absolute inset-0 bg-purple-500 rounded-lg blur opacity-50 animate-pulse"></div>
                      <div className="relative w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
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
                            d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>
                    </div>
                    <h2 className="text-xl font-bold text-white">
                      Add Questions
                    </h2>
                  </div>
                </div>

                <div className="p-8">
                  <QuestionForm questions={questions} onChange={setQuestions} />
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-4 mt-8">
              <button
                onClick={() => setStep(1)}
                className="relative group flex-1"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-gray-500 to-gray-600 rounded-xl blur opacity-0 group-hover:opacity-50 transition-opacity"></div>
                <div className="relative px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-white transition-colors flex items-center justify-center gap-2">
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
                  <span>Back to Details</span>
                </div>
              </button>

              <button
                onClick={handleSaveQuestions}
                disabled={saving}
                className="relative group flex-1"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl blur opacity-75 group-hover:opacity-100 transition-all duration-300 animate-pulse"></div>
                <div className="relative px-6 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-700 to-purple-700 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                  <div className="relative flex items-center justify-center gap-3">
                    {saving ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span className="text-white font-bold">SAVING...</span>
                      </>
                    ) : (
                      <>
                        <span className="text-white font-bold">
                          PUBLISH QUIZ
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
            </div>
          </div>
        )}

        {/* Step 3: Published */}
        {step === 3 && (
          <div
            className={`transform transition-all duration-1000 delay-400 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <div className="relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-3xl blur opacity-20 animate-pulse"></div>
              <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
                <div className="p-12 text-center">
                  {/* Success Animation */}
                  <div className="relative w-24 h-24 mx-auto mb-6">
                    <div className="absolute inset-0 bg-green-500 rounded-full blur-2xl animate-pulse"></div>
                    <div className="relative w-full h-full bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                      <svg
                        className="w-12 h-12 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  </div>

                  <h2 className="text-3xl font-white text-white mb-2">
                    Quiz Published!
                  </h2>
                  <p className="text-gray-400 mb-2">
                    Your quiz "{quizData?.title}" is now live.
                  </p>
                  <p className="text-sm text-gray-500 mb-8">
                    {questions.length} question
                    {questions.length !== 1 ? "s" : ""} added successfully
                  </p>

                  <div className="flex gap-4 justify-center">
                    <button
                      onClick={() => navigate("/admin/quizzes")}
                      className="relative group"
                    >
                      <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-75 group-hover:opacity-100 transition-all duration-300"></div>
                      <div className="relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl text-white font-medium">
                        View All Quizzes
                      </div>
                    </button>

                    <button
                      onClick={() => {
                        setStep(1);
                        setQuizData(null);
                        setQuizId(null);
                        setQuestions([]);
                      }}
                      className="relative group"
                    >
                      <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl blur opacity-0 group-hover:opacity-50 transition-opacity"></div>
                      <div className="relative px-8 py-4 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-white transition-colors">
                        Create Another
                      </div>
                    </button>
                  </div>

                  {/* Share Link */}
                  <div className="mt-8 pt-8 border-t border-white/10">
                    <p className="text-sm text-gray-400 mb-3">
                      Share this quiz with students
                    </p>
                    <div className="flex items-center gap-2 max-w-md mx-auto">
                      <div className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-gray-300">
                        quizverse.com/quiz/{quizId}
                      </div>
                      <button className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-white transition-colors">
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
                            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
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
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        .animate-float-slow {
          animation: float-slow 15s ease-in-out infinite;
        }
        .animate-shake {
          animation: shake 0.8s ease-in-out;
        }
      `}</style>
    </div>
  );
}

// Helper Badge component
function Badge({ color, children }) {
  const colors = {
    purple: "bg-purple-500/20 text-purple-400 border-purple-500/30",
    indigo: "bg-indigo-500/20 text-indigo-400 border-indigo-500/30",
  };

  return (
    <span
      className={`px-3 py-1 text-xs font-medium rounded-lg border ${
        colors[color] || colors.purple
      }`}
    >
      {children}
    </span>
  );
}
