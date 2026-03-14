import { useState, useEffect } from 'react';
import Button from '../common/Button';

const SUBJECTS = ['Mathematics', 'Science', 'English', 'History', 'Geography', 'Computer Science', 'General Knowledge'];

export default function QuizForm({ initial, onSubmit, submitLabel = 'Save' }) {
  const [form, setForm] = useState({
    title: '',
    subject: SUBJECTS[0],
    description: '',
    timer_type: 'none',
    time_limit: 0,
    due_date: '',
    ...initial,
  });

  useEffect(() => {
    if (initial) setForm(prev => ({ ...prev, ...initial }));
  }, [initial]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      time_limit: parseInt(form.time_limit) || 0,
      due_date: form.due_date || null,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-white mb-1">Title</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          required
          className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-white mb-1">Subject</label>
        <select
          name="subject"
          value={form.subject}
          onChange={handleChange}
          className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-white mb-1">Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-white mb-1">Due Date (optional)</label>
        <input
          name="due_date"
          type="datetime-local"
          value={form.due_date ? form.due_date.slice(0, 16) : ''}
          onChange={handleChange}
          className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-white mb-1">Timer Type</label>
          <select
            name="timer_type"
            value={form.timer_type}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="none">No Timer</option>
            <option value="per_quiz">Per Quiz (minutes)</option>
            <option value="per_question">Per Question (seconds)</option>
          </select>
        </div>

        {form.timer_type !== 'none' && (
          <div>
            <label className="block text-sm font-medium text-white mb-1">
              Time Limit ({form.timer_type === 'per_quiz' ? 'minutes' : 'seconds'})
            </label>
            <input
              name="time_limit"
              type="number"
              min="1"
              value={form.time_limit}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        )}
      </div>

      <Button type="submit" className="w-full">{submitLabel}</Button>
    </form>
  );
}
