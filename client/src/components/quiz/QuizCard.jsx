import { Link } from "react-router-dom";
import Badge from "../common/Badge";
import { useState } from "react";

export default function QuizCard({ quiz }) {
  const [isHovered, setIsHovered] = useState(false);

  const timerLabel = {
    none: null,
    per_quiz: `${quiz.time_limit}min total`,
    per_question: `${quiz.time_limit}s per question`,
  };

  const getDueBadge = () => {
    if (!quiz.due_date) return null;
    const now = new Date();
    const due = new Date(quiz.due_date);
    const hoursLeft = (due - now) / (1000 * 60 * 60);

    if (hoursLeft < 0) {
      return {
        color: "bg-red-500/20 text-red-400 border-red-500/30",
        text: "Overdue",
        icon: "⚠️",
      };
    }
    if (hoursLeft <= 24) {
      return {
        color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
        text: "Due Soon",
        icon: "⏰",
      };
    }
    return {
      color: "bg-green-500/20 text-green-400 border-green-500/30",
      text: `Due ${due.toLocaleDateString()}`,
      icon: "📅",
    };
  };

  const dueBadge = getDueBadge();
  const timerInfo = timerLabel[quiz.timer_type];

  return (
    <div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Card Glow Effect */}
      <div
        className={`absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-all duration-500 ${
          isHovered ? "opacity-30" : ""
        }`}
      ></div>

      {/* Main Card */}
      <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 overflow-hidden hover:border-indigo-500/30 transition-all duration-300">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0)`,
              backgroundSize: "20px 20px",
            }}
          ></div>
        </div>

        {/* Decorative Gradient */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-bl-full"></div>

        <div className="relative">
          {/* Badges Section */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex gap-2 flex-wrap">
              {/* Subject Badge */}
              <span className="px-3 py-1 text-xs font-medium rounded-lg bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center gap-1">
                <span>📚</span>
                {quiz.subject}
              </span>

              {/* Due Badge */}
              {dueBadge && (
                <span
                  className={`px-3 py-1 text-xs font-medium rounded-lg border flex items-center gap-1 ${dueBadge.color}`}
                >
                  <span>{dueBadge.icon}</span>
                  {dueBadge.text}
                </span>
              )}
            </div>

            {/* Timer Badge */}
            {timerInfo && (
              <span className="px-3 py-1 text-xs font-medium rounded-lg bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 flex items-center gap-1">
                <svg
                  className="w-3 h-3"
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
                {timerInfo}
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-400 group-hover:to-purple-400 transition-all duration-300">
            {quiz.title}
          </h3>

          {/* Description */}
          <p className="text-gray-400 text-sm mb-4 line-clamp-2 leading-relaxed">
            {quiz.description}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between pt-2 border-t border-white/10">
            {/* Question Count */}
            <div className="flex items-center gap-2 text-sm text-gray-400">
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
                  d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>
                {quiz.question_count}{" "}
                {quiz.question_count === 1 ? "question" : "questions"}
              </span>
            </div>

            {/* View Details Link */}
            <Link to={`/quizzes/${quiz.id}`} className="relative group/link">
              <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg blur opacity-0 group-hover/link:opacity-30 transition-opacity"></div>
              <div className="relative flex items-center gap-2 text-sm font-medium text-indigo-400 group-hover/link:text-white transition-colors">
                <span>View Details</span>
                <svg
                  className="w-4 h-4 group-hover/link:translate-x-1 transition-transform"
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
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
