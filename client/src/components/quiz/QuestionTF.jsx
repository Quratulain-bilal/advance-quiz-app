export default function QuestionTF({ question, selectedAnswer, onAnswer }) {
  return (
    <div className="flex gap-4">
      {['True', 'False'].map(option => (
        <label
          key={option}
          className={`flex-1 flex items-center justify-center gap-2 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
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
          <span className="font-medium text-gray-800">{option}</span>
        </label>
      ))}
    </div>
  );
}
