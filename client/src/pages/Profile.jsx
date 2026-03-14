import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

export default function ProfilePage() {
  const { user, login } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const [stats, setStats] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  const isTeacher = user?.role === 'teacher' || user?.role === 'admin';

  useEffect(() => {
    setIsVisible(true);

    if (isTeacher) {
      api.get('/api/admin/dashboard')
        .then(res => setStats(res.data))
        .catch(() => {});
    } else {
      api.get('/api/attempts/history')
        .then(res => {
          const attempts = res.data.filter(a => a.status === 'completed' || a.status === 'timed_out');
          const avg = attempts.length > 0
            ? Math.round(attempts.reduce((sum, a) => sum + (a.total_points > 0 ? (a.score / a.total_points) * 100 : 0), 0) / attempts.length)
            : 0;

          const subjectScores = {};
          attempts.forEach(a => {
            if (!subjectScores[a.subject]) subjectScores[a.subject] = [];
            subjectScores[a.subject].push(a.total_points > 0 ? (a.score / a.total_points) * 100 : 0);
          });
          let bestSubject = 'N/A';
          let bestAvg = 0;
          Object.entries(subjectScores).forEach(([subject, scores]) => {
            const subAvg = scores.reduce((s, v) => s + v, 0) / scores.length;
            if (subAvg > bestAvg) { bestAvg = subAvg; bestSubject = subject; }
          });

          setStats({ quizzesTaken: attempts.length, avgScore: avg, bestSubject });
        })
        .catch(() => {});
    }
  }, [isTeacher]);

  const handleSave = async () => {
    if (!name.trim() || name.trim() === user?.name) return;
    setSaving(true);
    try {
      const res = await api.put('/auth/profile', { name: name.trim() });
      if (login) login(res.data.user);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch {}
    setSaving(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className={`relative max-w-3xl mx-auto px-4 py-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {/* Profile Header */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 mb-6">
          <div className="flex items-center gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full blur opacity-50"></div>
              {user?.avatar ? (
                <img src={user.avatar} alt="" className="relative w-24 h-24 rounded-full border-4 border-white/10" />
              ) : (
                <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-3xl border-4 border-white/10">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
              )}
            </div>

            <div className="flex-1">
              {/* Editable Name */}
              <div className="flex items-center gap-3 mb-2">
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xl font-bold text-white focus:outline-none focus:border-indigo-500 transition-colors"
                />
                <button
                  onClick={handleSave}
                  disabled={saving || !name.trim() || name.trim() === user?.name}
                  className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {saving ? 'Saving...' : saved ? 'Saved!' : 'Save'}
                </button>
              </div>

              {/* Email (read-only) */}
              <p className="text-gray-400 text-sm mb-2">{user?.email}</p>

              <div className="flex items-center gap-3">
                <span className="text-xs px-3 py-1 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-indigo-400 rounded-full border border-indigo-500/30 capitalize font-medium">
                  {user?.role}
                </span>
                <span className="text-xs text-gray-500">
                  Member since {user?.created_at ? new Date(user.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'N/A'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        {stats && (
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
            <h2 className="text-lg font-bold text-white mb-6">
              {isTeacher ? 'Teaching Stats' : 'Quiz Stats'}
            </h2>
            <div className="grid grid-cols-3 gap-4">
              {isTeacher ? (
                <>
                  <StatCard label="Quizzes Created" value={stats.total_quizzes} color="indigo" />
                  <StatCard label="Total Students" value={stats.total_students} color="purple" />
                  <StatCard label="Total Attempts" value={stats.total_attempts} color="pink" />
                </>
              ) : (
                <>
                  <StatCard label="Quizzes Taken" value={stats.quizzesTaken} color="indigo" />
                  <StatCard label="Average Score" value={`${stats.avgScore}%`} color="purple" />
                  <StatCard label="Best Subject" value={stats.bestSubject} color="pink" />
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value, color }) {
  const colors = {
    indigo: 'from-indigo-500/20 to-indigo-600/20 border-indigo-500/30 text-indigo-400',
    purple: 'from-purple-500/20 to-purple-600/20 border-purple-500/30 text-purple-400',
    pink: 'from-pink-500/20 to-pink-600/20 border-pink-500/30 text-pink-400',
  };
  return (
    <div className={`bg-gradient-to-br ${colors[color]} border rounded-xl p-4 text-center`}>
      <div className="text-2xl font-bold text-white mb-1">{value}</div>
      <div className="text-xs text-gray-400">{label}</div>
    </div>
  );
}
