export default function QuestionMCQ({ question, selectedAnswer, onAnswer }) {
  const options = question.options || [];

  return (
    <div className="space-y-3">
      {options.map((option, idx) => (
        <label
          key={idx}
          className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
            selectedAnswer === option
              ? 'border-indigo-500 bg-indigo-50'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <input
            type="radio"
            name={`question-${question.id}`}
            checked={selectedAnswer === option}
            onChange={() => onAnswer(option)}
            className="w-4 h-4 text-indigo-600"
          />
          <span className="text-gray-800">{option}</span>
        </label>
      ))}
    </div>
  );
}
