import React, { useState } from 'react';
import { GraduationCap, Users, Shield, ChevronRight } from 'lucide-react';
import { UserRole } from '../App';

interface LoginPageProps {
  onLogin: (role: UserRole, name: string) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>(null);
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [name, setName] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const roles = [
    {
      id: 'student' as const,
      title: 'Student',
      description: 'Track achievements, build portfolio',
      icon: GraduationCap,
      color: 'bg-blue-500'
    },
    {
      id: 'faculty' as const,
      title: 'Faculty',
      description: 'Review and approve student activities',
      icon: Users,
      color: 'bg-green-500'
    },
    {
      id: 'admin' as const,
      title: 'Admin',
      description: 'Analytics and institutional management',
      icon: Shield,
      color: 'bg-purple-500'
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const endpoint = isRegister ? '/api/register' : '/api/login';
      const res = await fetch(`http://localhost:4000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: credentials.email,
          password: credentials.password,
          role: selectedRole,
          name: isRegister ? name : undefined
        })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Login failed');
        setLoading(false);
        return;
      }
      localStorage.setItem('navyug_token', data.token);
      onLogin(data.user.role, data.user.name);
    } catch (err) {
      setError('Network error');
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500 rounded-full mb-4">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Smart Student Hub</h1>
            <p className="text-gray-600">Empowering Students, Simplifying Institutions</p>
          </div>

          {!selectedRole ? (
            /* Role Selection */
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-900 text-center mb-6">Select Your Role</h2>
              {roles.map((role) => (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className="w-full p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all duration-200 group"
                >
                  <div className="flex items-center">
                    <div className={`w-12 h-12 ${role.color} rounded-lg flex items-center justify-center mr-4`}>
                      <role.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-left flex-1">
                      <h3 className="font-semibold text-gray-900">{role.title}</h3>
                      <p className="text-sm text-gray-500">{role.description}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
                  </div>
                </button>
              ))}
            </div>
          ) : (
            /* Login Form */
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <button
                onClick={() => setSelectedRole(null)}
                className="mb-6 text-blue-500 hover:text-blue-600 font-medium"
              >
                ← Back to role selection
              </button>
              
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  Sign in as {roles.find(r => r.id === selectedRole)?.title}
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {isRegister && (
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your full name"
                    />
                  </div>
                )}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={credentials.email}
                    onChange={(e) => setCredentials({...credentials, email: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    value={credentials.password}
                    onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your password"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200"
                  disabled={loading}
                >
                  {loading ? 'Signing In...' : 'Sign In'}
                </button>
              </form>

              <div className="mt-4 flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  {isRegister ? 'Already have an account?' : "Don't have an account?"}
                </div>
                <button
                  onClick={() => setIsRegister(!isRegister)}
                  className="text-blue-500 hover:underline text-sm"
                >
                  {isRegister ? 'Sign In' : 'Register'}
                </button>
              </div>

              {error && (
                <div className="mt-4 text-center text-red-500 text-sm">{error}</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;