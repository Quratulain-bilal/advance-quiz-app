import { useState, useEffect, useCallback, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../utils/api";
import useTimer from "../../hooks/useTimer";
import QuestionMCQ from "../../components/quiz/QuestionMCQ";
import QuestionTF from "../../components/quiz/QuestionTF";
import QuestionShort from "../../components/quiz/QuestionShort";
import ProgressBar from "../../components/quiz/ProgressBar";
import Timer from "../../components/common/Timer";
import Button from "../../components/common/Button";
import LoadingSpinner from "../../components/common/LoadingSpinner";

const BACKUP_KEY = (quizId) => `quiz_backup_${quizId}`;

export default function QuizTakingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [attempt, setAttempt] = useState(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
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

  const handleTimeUp = useCallback(() => {
    if (quiz?.timer_type === "per_question") {
      if (currentIdx < (quiz?.questions?.length || 0) - 1) {
        setCurrentIdx((prev) => prev + 1);
      } else {
        submitQuiz(true);
      }
    } else {
      submitQuiz(true);
    }
  }, [quiz, currentIdx]);

  const timerSeconds =
    quiz?.timer_type === "per_quiz"
      ? quiz.time_limit * 60
      : quiz?.timer_type === "per_question"
      ? quiz.time_limit
      : 0;

  const { timeLeft, start, reset } = useTimer(timerSeconds, handleTimeUp);

  useEffect(() => {
    const init = async () => {
      try {
        const [quizRes, attemptRes] = await Promise.all([
          api.get(`/api/quizzes/${id}`),
          api.post("/api/attempts/start", { quiz_id: id }),
        ]);

        setQuiz(quizRes.data);
        setAttempt(attemptRes.data);

        const backup = localStorage.getItem(BACKUP_KEY(id));
        if (backup) {
          try {
            setAnswers(JSON.parse(backup));
          } catch {}
        }
      } catch {
        navigate("/quizzes");
      } finally {
        setLoading(false);
      }
    };
    init();
  }, [id, navigate]);

  useEffect(() => {
    if (quiz && quiz.timer_type !== "none") {
      const seconds =
        quiz.timer_type === "per_quiz" ? quiz.time_limit * 60 : quiz.time_limit;
      reset(seconds);
    }
  }, [quiz]);

  useEffect(() => {
    if (quiz?.timer_type === "per_question") {
      reset(quiz.time_limit);
    }
  }, [currentIdx]);

  useEffect(() => {
    if (Object.keys(answers).length > 0) {
      localStorage.setItem(BACKUP_KEY(id), JSON.stringify(answers));
    }
  }, [answers, id]);

  const setAnswer = (questionId, answer) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const submitQuiz = async (timedOut = false) => {
    if (submitting) return;
    setSubmitting(true);

    try {
      const answerArray = Object.entries(answers).map(
        ([question_id, selected_answer]) => ({
          question_id,
          selected_answer,
        })
      );

      const res = await api.post(`/api/attempts/${attempt.id}/submit`, {
        answers: answerArray,
        timed_out: timedOut,
      });

      localStorage.removeItem(BACKUP_KEY(id));
      navigate(`/quizzes/${id}/results/${res.data.id}`);
    } catch (err) {
      console.error("Submit error:", err);
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!quiz || !attempt) return null;

  const questions = quiz.questions || [];
  const currentQuestion = questions[currentIdx];
  const answeredCount = Object.keys(answers).length;

  const QuestionComponent =
    {
      mcq: QuestionMCQ,
      tf: QuestionTF,
      short: QuestionShort,
    }[currentQuestion?.type] || QuestionShort;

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
      <div className="relative z-10 p-6 max-w-4xl mx-auto">
        {/* Header */}
        <div
          className={`flex items-center justify-between mb-6 transform transition-all duration-1000 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "-translate-y-10 opacity-0"
          }`}
        >
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-indigo-500 rounded-xl blur opacity-50 animate-pulse"></div>
              <div className="relative w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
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
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">{quiz.title}</h1>
              <p className="text-sm text-gray-400">
                Answer all questions carefully
              </p>
            </div>
          </div>

          {quiz.timer_type !== "none" && (
            <div className="relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-50 animate-pulse"></div>
              <div className="relative bg-white/5 border border-white/10 rounded-xl px-6 py-3">
                <Timer timeLeft={timeLeft} />
              </div>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        <div
          className={`transform transition-all duration-1000 delay-200 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="relative mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Progress</span>
              <span className="text-sm text-indigo-400 font-medium">
                {answeredCount}/{questions.length} Answered
              </span>
            </div>
            <div className="relative h-3 bg-white/5 rounded-full overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
                style={{
                  width: `${(answeredCount / questions.length) * 100}%`,
                }}
              >
                <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Question Card */}
        <div
          className={`relative transform transition-all duration-1000 delay-400 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur opacity-20 animate-pulse"></div>

          <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
            {/* Question Header */}
            <div className="relative px-8 pt-8 pb-4 border-b border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="absolute inset-0 bg-indigo-500 rounded-lg blur opacity-50 animate-pulse"></div>
                    <div className="relative w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold">
                        {currentIdx + 1}
                      </span>
                    </div>
                  </div>
                  <div>
                    <span className="text-sm text-gray-400">
                      Question {currentIdx + 1} of {questions.length}
                    </span>
                    <h2 className="text-xl font-bold text-white mt-1">
                      {currentQuestion.question_text}
                    </h2>
                  </div>
                </div>

                <div className="px-4 py-2 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 rounded-xl">
                  <span className="text-sm font-medium text-indigo-400">
                    {currentQuestion.points} points
                  </span>
                </div>
              </div>
            </div>

            {/* Question Content */}
            <div className="p-8">
              <QuestionComponent
                question={currentQuestion}
                selectedAnswer={answers[currentQuestion.id]}
                onAnswer={(val) => setAnswer(currentQuestion.id, val)}
              />
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div
          className={`mt-8 flex items-center justify-between transform transition-all duration-1000 delay-600 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <button
            onClick={() => setCurrentIdx((prev) => prev - 1)}
            disabled={currentIdx === 0}
            className="relative group"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-0 group-hover:opacity-50 transition-opacity"></div>
            <div
              className={`relative px-6 py-3 rounded-xl flex items-center gap-2 transition-all ${
                currentIdx === 0
                  ? "bg-white/5 border border-white/10 text-gray-500 cursor-not-allowed"
                  : "bg-white/5 border border-white/10 text-white hover:bg-white/10"
              }`}
            >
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
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              <span>Previous</span>
            </div>
          </button>

          {/* Question Dots */}
          <div className="flex items-center gap-2">
            {questions.map((q, idx) => (
              <button
                key={q.id}
                onClick={() => setCurrentIdx(idx)}
                className="relative group"
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-medium transition-all duration-300 ${
                    idx === currentIdx
                      ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg"
                      : answers[q.id]
                      ? "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30"
                      : "bg-white/5 border border-white/10 text-gray-400 hover:bg-white/10"
                  }`}
                >
                  {idx + 1}
                </div>
                {answers[q.id] && idx !== currentIdx && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0a0a0f]">
                    <span className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75"></span>
                  </div>
                )}
              </button>
            ))}
          </div>

          {currentIdx < questions.length - 1 ? (
            <button
              onClick={() => setCurrentIdx((prev) => prev + 1)}
              className="relative group"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-0 group-hover:opacity-50 transition-opacity"></div>
              <div className="relative px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 flex items-center gap-2">
                <span>Next</span>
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
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </button>
          ) : (
            <button
              onClick={() => submitQuiz(false)}
              disabled={submitting}
              className="relative group"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl blur opacity-75 group-hover:opacity-100 transition-all duration-300 animate-pulse"></div>
              <div className="relative px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl text-white font-bold flex items-center gap-2">
                {submitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Quiz</span>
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
                  </>
                )}
              </div>
            </button>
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
