import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Bell, LogOut, Menu, Search, X, Check } from 'lucide-react';

export default function Navbar({ onMenuToggle }) {
  const { user, logout } = useAuth();
  const { getNotifications, markNotificationRead } = useData();
  const navigate = useNavigate();
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  const notifications = user ? getNotifications(user.id) : [];
  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotif(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfile(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="topbar">
      <div className="flex items-center gap-4">
        <button onClick={onMenuToggle} className="lg:hidden p-2 hover:bg-surface-100 rounded-lg transition-colors">
          <Menu className="w-5 h-5 text-surface-600" />
        </button>
        <div className="hidden md:flex items-center gap-2 bg-surface-50 rounded-xl px-4 py-2 w-80 border border-surface-100">
          <Search className="w-4 h-4 text-surface-400" />
          <input type="text" placeholder="Search patients, doctors, reports..." className="bg-transparent border-none outline-none text-sm flex-1 text-surface-700 placeholder-surface-400" />
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button onClick={() => setShowNotif(!showNotif)} className="relative p-2.5 hover:bg-surface-50 rounded-xl transition-colors">
            <Bell className="w-5 h-5 text-surface-500" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-danger-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse-slow">
                {unreadCount}
              </span>
            )}
          </button>
          {showNotif && (
            <div className="absolute right-0 top-12 w-80 bg-white rounded-xl shadow-xl border border-surface-100 z-50 animate-slide-up overflow-hidden">
              <div className="p-3 border-b border-surface-100 flex items-center justify-between">
                <h3 className="font-semibold text-surface-800 text-sm">Notifications</h3>
                <span className="badge badge-info text-[10px]">{unreadCount} new</span>
              </div>
              <div className="max-h-72 overflow-y-auto">
                {notifications.length === 0 ? (
                  <p className="p-4 text-sm text-surface-400 text-center">No notifications</p>
                ) : notifications.slice(0, 8).map(n => (
                  <div
                    key={n.id}
                    onClick={() => markNotificationRead(n.id)}
                    className={`p-3 border-b border-surface-50 cursor-pointer hover:bg-surface-50 transition-colors ${!n.read ? 'bg-primary-50/30' : ''}`}
                  >
                    <div className="flex items-start gap-2">
                      {!n.read && <div className="w-2 h-2 rounded-full bg-primary-500 mt-1.5 shrink-0" />}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-surface-700">{n.message}</p>
                        <p className="text-xs text-surface-400 mt-1">{n.date}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative" ref={profileRef}>
          <button onClick={() => setShowProfile(!showProfile)} className="flex items-center gap-2 p-1.5 hover:bg-surface-50 rounded-xl transition-colors">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white text-sm font-semibold">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-surface-700">{user?.name}</p>
              <p className="text-[11px] text-surface-400 capitalize">{user?.role}</p>
            </div>
          </button>
          {showProfile && (
            <div className="absolute right-0 top-12 w-48 bg-white rounded-xl shadow-xl border border-surface-100 z-50 animate-slide-up overflow-hidden">
              <button onClick={handleLogout} className="w-full flex items-center gap-2 p-3 text-sm text-danger-500 hover:bg-danger-50 transition-colors">
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
