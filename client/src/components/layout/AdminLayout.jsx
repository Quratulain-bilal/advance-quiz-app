import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import LoadingSpinner from '../common/LoadingSpinner';
import Chatbot from '../common/Chatbot';

export default function AdminLayout() {
  const { user, loading } = useAuth();

  if (loading) return <LoadingSpinner />;
  if (!user) return <Navigate to="/admin/login" />;
  if (user.role !== 'teacher' && user.role !== 'admin') return <Navigate to="/dashboard" />;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar role={user.role} />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
      <Chatbot />
    </div>
  );
}
