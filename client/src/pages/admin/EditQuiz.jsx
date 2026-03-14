import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../utils/api";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import QuizForm from "../../components/admin/QuizForm";
import QuestionForm from "../../components/admin/QuestionForm";
import LoadingSpinner from "../../components/common/LoadingSpinner";

export default function EditQuizPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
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
      .get(`/api/quizzes/teacher/${id}`)
      .then((res) => {
        setQuiz(res.data);
        setQuestions(res.data.questions || []);
      })
      .catch(() => navigate("/admin/quizzes"))
      .finally(() => setLoading(false));

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [id, navigate]);

  const handleQuizUpdate = async (data) => {
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      await api.put(`/api/quizzes/${id}`, {
        ...data,
        is_active: quiz.is_active,
      });
      setSuccess("Quiz details updated!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to update quiz");
    } finally {
      setSaving(false);
    }
  };

  const handleSaveQuestions = async () => {
    const invalid = questions.find(
      (q) => !q.question_text || !q.correct_answer
    );
    if (invalid) {
      setError("All questions must have text and a correct answer");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");
    try {
      await api.post("/api/questions/bulk", { quiz_id: id, questions });
      setSuccess("Questions saved!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to save questions");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!quiz) return null;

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
        {/* Header Section */}
        <div
          className={`flex items-center justify-between mb-8 transform transition-all duration-1000 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "-translate-y-10 opacity-0"
          }`}
        >
          <div className="relative">
            <h1 className="text-4xl font-white bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Edit Quiz
            </h1>
            <div className="absolute -bottom-2 left-0 w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></div>
            <p className="text-gray-400 mt-4 text-sm flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              {quiz.title}
            </p>
          </div>

          <button
            onClick={() => navigate("/admin/quizzes")}
            className="relative group"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-0 group-hover:opacity-50 transition-opacity"></div>
            <div className="relative px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-white transition-colors flex items-center gap-2">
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
              <span>Back to Quizzes</span>
            </div>
          </button>
        </div>

        {/* Alert Messages */}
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

        {success && (
          <div className="mb-6 transform transition-all duration-500">
            <div className="relative">
              <div className="absolute -inset-0.5 bg-green-500 rounded-2xl blur opacity-20"></div>
              <div className="relative bg-green-500/10 border border-green-500/30 rounded-2xl px-6 py-4">
                <p className="text-green-400 text-sm flex items-center gap-2">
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
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  {success}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Quiz Details Card */}
        <div
          className={`relative transform transition-all duration-1000 delay-200 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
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
                <h2 className="text-xl font-bold text-white">Quiz Details</h2>
              </div>
            </div>

            <div className="p-8">
              <QuizForm
                initial={quiz}
                onSubmit={handleQuizUpdate}
                submitLabel={saving ? "Saving..." : "Update Details"}
              />
            </div>
          </div>
        </div>

        {/* Questions Section */}
        <div
          className={`relative transform transition-all duration-1000 delay-400 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="mt-8">
            <div className="flex items-center justify-between mb-6">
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
                  Questions{" "}
                  <span className="text-gray-400 text-sm ml-2">
                    ({questions.length})
                  </span>
                </h2>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl blur opacity-20 animate-pulse"></div>

              <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
                <div className="p-8">
                  <QuestionForm questions={questions} onChange={setQuestions} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div
          className={`mt-8 transform transition-all duration-1000 delay-600 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <button
            onClick={handleSaveQuestions}
            disabled={saving}
            className="relative w-full group"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-75 group-hover:opacity-100 transition-all duration-300 animate-pulse"></div>
            <div className="relative py-5 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-700 to-purple-700 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              <div className="relative flex items-center justify-center gap-3">
                {saving ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span className="text-white font-bold text-lg">
                      SAVING...
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-white font-bold text-lg">
                      SAVE ALL QUESTIONS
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
