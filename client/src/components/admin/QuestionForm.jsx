import { useState } from 'react';
import Button from '../common/Button';

const EMPTY_QUESTION = { type: 'mcq', question_text: '', options: ['', '', '', ''], correct_answer: '', points: 1 };

export default function QuestionForm({ questions, onChange }) {
  const [editIdx, setEditIdx] = useState(null);

  const addQuestion = () => {
    onChange([...questions, { ...EMPTY_QUESTION, options: ['', '', '', ''] }]);
    setEditIdx(questions.length);
  };

  const removeQuestion = (idx) => {
    onChange(questions.filter((_, i) => i !== idx));
    if (editIdx === idx) setEditIdx(null);
  };

  const updateQuestion = (idx, field, value) => {
    const updated = [...questions];
    updated[idx] = { ...updated[idx], [field]: value };

    // Reset options and correct answer when type changes
    if (field === 'type') {
      if (value === 'tf') {
        updated[idx].options = ['True', 'False'];
        updated[idx].correct_answer = '';
      } else if (value === 'mcq') {
        updated[idx].options = ['', '', '', ''];
        updated[idx].correct_answer = '';
      } else {
        updated[idx].options = [];
        updated[idx].correct_answer = '';
      }
    }

    onChange(updated);
  };

  const updateOption = (qIdx, oIdx, value) => {
    const updated = [...questions];
    const opts = [...updated[qIdx].options];
    opts[oIdx] = value;
    updated[qIdx] = { ...updated[qIdx], options: opts };
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      {questions.map((q, idx) => (
        <div key={idx} className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <button
              type="button"
              onClick={() => setEditIdx(editIdx === idx ? null : idx)}
              className="text-sm font-semibold text-gray-900 hover:text-indigo-600"
            >
              Question {idx + 1}: {q.question_text || '(untitled)'}
            </button>
            <div className="flex gap-2">
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded uppercase">{q.type}</span>
              <button type="button" onClick={() => removeQuestion(idx)} className="text-red-500 hover:text-red-700 text-sm">
                Remove
              </button>
            </div>
          </div>

          {editIdx === idx && (
            <div className="space-y-4 pt-3 border-t border-gray-100">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                  <select
                    value={q.type}
                    onChange={e => updateQuestion(idx, 'type', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="mcq">Multiple Choice</option>
                    <option value="tf">True / False</option>
                    <option value="short">Short Answer</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Points</label>
                  <input
                    type="number"
                    min="1"
                    value={q.points}
                    onChange={e => updateQuestion(idx, 'points', parseInt(e.target.value) || 1)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Question Text</label>
                <textarea
                  value={q.question_text}
                  onChange={e => updateQuestion(idx, 'question_text', e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {q.type === 'mcq' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Options</label>
                  <div className="space-y-2">
                    {q.options.map((opt, oIdx) => (
                      <div key={oIdx} className="flex items-center gap-2">
                        <input
                          type="radio"
                          name={`correct-${idx}`}
                          checked={q.correct_answer === opt && opt !== ''}
                          onChange={() => updateQuestion(idx, 'correct_answer', opt)}
                          className="w-4 h-4 text-indigo-600"
                        />
                        <input
                          value={opt}
                          onChange={e => updateOption(idx, oIdx, e.target.value)}
                          placeholder={`Option ${oIdx + 1}`}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Select the radio button next to the correct answer</p>
                </div>
              )}

              {q.type === 'tf' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Correct Answer</label>
                  <div className="flex gap-4">
                    {['True', 'False'].map(val => (
                      <label key={val} className="flex items-center gap-2">
                        <input
                          type="radio"
                          name={`tf-correct-${idx}`}
                          checked={q.correct_answer === val}
                          onChange={() => updateQuestion(idx, 'correct_answer', val)}
                          className="w-4 h-4 text-indigo-600"
                        />
                        <span>{val}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {q.type === 'short' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Correct Answer</label>
                  <input
                    value={q.correct_answer}
                    onChange={e => updateQuestion(idx, 'correct_answer', e.target.value)}
                    placeholder="The expected answer (case-insensitive)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              )}
            </div>
          )}
        </div>
      ))}

      <button
        type="button"
        onClick={addQuestion}
        className="w-full py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 hover:border-indigo-400 hover:text-indigo-600 transition-colors font-medium"
      >
        + Add Question
      </button>
    </div>
  );
}
