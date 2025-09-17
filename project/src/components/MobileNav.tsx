import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Target, Users, FileText, BarChart3, Settings } from 'lucide-react';
import { UserRole } from '../App';

interface MobileNavProps {
  userRole: UserRole;
}

const MobileNav: React.FC<MobileNavProps> = ({ userRole }) => {
  const location = useLocation();

  const getNavItems = () => {
    if (userRole === 'student') {
      return [
        { path: '/dashboard', icon: Home, label: 'Home' },
        { path: '/activities', icon: Target, label: 'Activities' },
        { path: '/portfolio', icon: FileText, label: 'Portfolio' },
        { path: '/settings', icon: Settings, label: 'Settings' }
      ];
    } else if (userRole === 'faculty') {
      return [
        { path: '/faculty', icon: Users, label: 'Review' },
        { path: '/analytics', icon: BarChart3, label: 'Analytics' },
        { path: '/settings', icon: Settings, label: 'Settings' }
      ];
    } else {
      return [
        { path: '/analytics', icon: BarChart3, label: 'Analytics' },
        { path: '/faculty', icon: Users, label: 'Faculty' },
        { path: '/settings', icon: Settings, label: 'Settings' }
      ];
    }
  };

  const navItems = getNavItems();

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
      <div className="flex justify-around">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
                isActive
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <item.icon className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default MobileNav;