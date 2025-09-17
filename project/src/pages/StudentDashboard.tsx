import React, { useEffect, useState } from 'react';
import { User, Award, Calendar, TrendingUp, Bell, Star, Trophy, Target } from 'lucide-react';
import { fetchProfile } from '../utils/auth';

const StudentDashboard: React.FC = () => {
  const achievements = [
    { id: 1, title: 'AWS Cloud Certification', status: 'approved', date: '2024-01-15' },
    { id: 2, title: 'Hackathon Winner', status: 'pending', date: '2024-01-10' },
    { id: 3, title: 'Volunteer Work', status: 'approved', date: '2024-01-05' },
  ];

  const notifications = [
    { id: 1, message: 'AWS Certification approved by Dr. Smith', type: 'success', time: '2 hours ago' },
    { id: 2, message: 'New competition opportunity available', type: 'info', time: '1 day ago' },
    { id: 3, message: 'Portfolio view increased by 15%', type: 'info', time: '2 days ago' },
  ];

  const [user, setUser] = useState<{ name?: string } | null>(null);

  useEffect(() => {
    fetchProfile().then(u => setUser(u));
  }, []);

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Welcome back, {user?.name || 'Student'}!</h1>
        <p className="text-gray-600">Here's your academic progress overview</p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
        <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <User className="w-10 h-10 text-white" />
          </div>
          <div className="text-center md:text-left flex-1">
            <h2 className="text-xl font-bold text-gray-900">{user?.name || 'Student'}</h2>
            <p className="text-gray-600 mb-2">Roll No: CS2021001 | Computer Science Engineering</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm">
              <div className="bg-blue-50 px-3 py-1 rounded-full">
                <span className="text-blue-600 font-medium">Year 3</span>
              </div>
              <div className="bg-green-50 px-3 py-1 rounded-full">
                <span className="text-green-600 font-medium">GPA: 8.7</span>
              </div>
              <div className="bg-purple-50 px-3 py-1 rounded-full">
                <span className="text-purple-600 font-medium">Attendance: 92%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Total Achievements</p>
              <p className="text-3xl font-bold">24</p>
              <p className="text-blue-100 text-sm mt-1">+3 this month</p>
            </div>
            <Trophy className="w-12 h-12 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Certifications</p>
              <p className="text-3xl font-bold">8</p>
              <p className="text-green-100 text-sm mt-1">2 in progress</p>
            </div>
            <Award className="w-12 h-12 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Portfolio Views</p>
              <p className="text-3xl font-bold">156</p>
              <p className="text-purple-100 text-sm mt-1">+12% this week</p>
            </div>
            <TrendingUp className="w-12 h-12 text-purple-200" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activities */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Recent Activities</h3>
              <Target className="w-5 h-5 text-gray-400" />
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {achievements.map((achievement) => (
                <div key={achievement.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      achievement.status === 'approved' ? 'bg-green-500' :
                      achievement.status === 'pending' ? 'bg-yellow-500' : 'bg-red-500'
                    }`} />
                    <div>
                      <p className="font-medium text-gray-900">{achievement.title}</p>
                      <p className="text-sm text-gray-500">{achievement.date}</p>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                    achievement.status === 'approved' ? 'bg-green-100 text-green-800' :
                    achievement.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {achievement.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
              <Bell className="w-5 h-5 text-gray-400" />
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {notifications.map((notification) => (
                <div key={notification.id} className="flex items-start space-x-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    notification.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">{notification.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Achievement Progress */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mt-8 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Achievement Progress</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: 'Certifications', current: 8, target: 12, color: 'bg-blue-500' },
            { label: 'Competitions', current: 5, target: 8, color: 'bg-green-500' },
            { label: 'Volunteer Hours', current: 45, target: 60, color: 'bg-purple-500' }
          ].map((item, index) => (
            <div key={index}>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">{item.label}</span>
                <span className="text-gray-900 font-medium">{item.current}/{item.target}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${item.color} transition-all duration-300`}
                  style={{ width: `${(item.current / item.target) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;