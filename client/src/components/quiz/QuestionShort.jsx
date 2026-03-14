export default function QuestionShort({ question, selectedAnswer, onAnswer }) {
  return (
    <div>
      <input
        type="text"
        value={selectedAnswer || ''}
        onChange={e => onAnswer(e.target.value)}
        placeholder="Type your answer here..."
        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500 text-gray-800"
      />
    </div>
  );
}
