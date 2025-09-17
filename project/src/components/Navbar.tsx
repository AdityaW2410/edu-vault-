import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  GraduationCap, 
  Home, 
  Target, 
  Users, 
  FileText, 
  BarChart3, 
  Settings, 
  LogOut 
} from 'lucide-react';
import { UserRole } from '../App';

interface NavbarProps {
  user: { role: UserRole; name: string };
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  const location = useLocation();

  const getNavItems = () => {
    const commonItems = [
      { path: '/settings', icon: Settings, label: 'Settings' }
    ];

    if (user.role === 'student') {
      return [
        { path: '/dashboard', icon: Home, label: 'Dashboard' },
        { path: '/activities', icon: Target, label: 'Activities' },
        { path: '/portfolio', icon: FileText, label: 'Portfolio' },
        ...commonItems
      ];
    } else if (user.role === 'faculty') {
      return [
        { path: '/faculty', icon: Users, label: 'Review Panel' },
        { path: '/analytics', icon: BarChart3, label: 'Analytics' },
        ...commonItems
      ];
    } else {
      return [
        { path: '/analytics', icon: BarChart3, label: 'Analytics' },
        { path: '/faculty', icon: Users, label: 'Faculty Panel' },
        ...commonItems
      ];
    }
  };

  const navItems = getNavItems();

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 z-10">
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-gray-900">Smart Student Hub</h1>
              <p className="text-xs text-gray-500 capitalize">{user.role} Portal</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold text-sm">
                {user.name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <div>
              <p className="font-medium text-gray-900">{user.name}</p>
              <p className="text-xs text-gray-500 capitalize">{user.role}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center space-x-2 w-full px-4 py-2 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;