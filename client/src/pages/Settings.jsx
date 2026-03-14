import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const [isVisible, setIsVisible] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [notifications, setNotifications] = useState({
    quiz_available: true,
    due_reminder: true,
    quiz_graded: true,
  });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const toggleNotification = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className={`relative max-w-3xl mx-auto px-4 py-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h1 className="text-2xl font-bold text-white mb-8">Settings</h1>

        {/* Account Info */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 mb-6">
          <h2 className="text-lg font-bold text-white mb-4">Account Information</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b border-white/5">
              <span className="text-gray-400 text-sm">Email</span>
              <span className="text-white text-sm">{user?.email}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-white/5">
              <span className="text-gray-400 text-sm">Role</span>
              <span className="text-xs px-3 py-1 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-indigo-400 rounded-full border border-indigo-500/30 capitalize">
                {user?.role}
              </span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="text-gray-400 text-sm">Joined</span>
              <span className="text-white text-sm">
                {user?.created_at ? new Date(user.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'N/A'}
              </span>
            </div>
          </div>
        </div>

        {/* Notification Preferences */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 mb-6">
          <h2 className="text-lg font-bold text-white mb-4">Notification Preferences</h2>
          <div className="space-y-4">
            {[
              { key: 'quiz_available', label: 'New Quiz Available', desc: 'Get notified when a new quiz is published' },
              { key: 'due_reminder', label: 'Due Date Reminders', desc: 'Reminder before quiz deadlines' },
              { key: 'quiz_graded', label: 'Quiz Graded', desc: 'Get notified when your quiz is graded' },
            ].map(({ key, label, desc }) => (
              <div key={key} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                <div>
                  <p className="text-white text-sm font-medium">{label}</p>
                  <p className="text-gray-500 text-xs">{desc}</p>
                </div>
                <button
                  onClick={() => toggleNotification(key)}
                  className={`relative w-11 h-6 rounded-full transition-colors ${notifications[key] ? 'bg-indigo-600' : 'bg-white/10'}`}
                >
                  <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${notifications[key] ? 'translate-x-5' : 'translate-x-0'}`}></span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-white/5 backdrop-blur-xl border border-red-500/20 rounded-2xl p-8">
          <h2 className="text-lg font-bold text-red-400 mb-4">Danger Zone</h2>
          {!showLogoutConfirm ? (
            <button
              onClick={() => setShowLogoutConfirm(true)}
              className="px-4 py-2 bg-red-500/10 text-red-400 border border-red-500/30 rounded-lg hover:bg-red-500/20 transition-colors text-sm"
            >
              Logout
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <span className="text-gray-400 text-sm">Are you sure?</span>
              <button
                onClick={logout}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
              >
                Yes, Logout
              </button>
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="px-4 py-2 bg-white/5 text-gray-400 rounded-lg hover:bg-white/10 transition-colors text-sm"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
