import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { TrendingUp, Users, Award, Download, FileText } from 'lucide-react';

const Analytics: React.FC = () => {
  const activityData = [
    { month: 'Sep', certifications: 45, competitions: 12, volunteering: 28, internships: 8 },
    { month: 'Oct', certifications: 52, competitions: 18, volunteering: 35, internships: 15 },
    { month: 'Nov', certifications: 48, competitions: 22, volunteering: 42, internships: 12 },
    { month: 'Dec', certifications: 61, competitions: 16, volunteering: 38, internships: 20 },
    { month: 'Jan', certifications: 68, competitions: 24, volunteering: 45, internships: 18 },
  ];

  const departmentData = [
    { name: 'Computer Science', value: 245, color: '#3B82F6' },
    { name: 'Information Technology', value: 189, color: '#10B981' },
    { name: 'Electronics', value: 156, color: '#F97316' },
    { name: 'Mechanical', value: 134, color: '#8B5CF6' },
    { name: 'Civil', value: 98, color: '#EF4444' },
  ];

  const placementData = [
    { month: 'Sep', readiness: 65 },
    { month: 'Oct', readiness: 68 },
    { month: 'Nov', readiness: 72 },
    { month: 'Dec', readiness: 75 },
    { month: 'Jan', readiness: 78 },
  ];

  const totalActivities = activityData[activityData.length - 1];
  const currentTotal = totalActivities.certifications + totalActivities.competitions + 
                      totalActivities.volunteering + totalActivities.internships;

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Analytics & Reporting</h1>
          <p className="text-gray-600">Institutional overview and student activity insights</p>
        </div>
        <div className="flex space-x-3">
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors">
            <Download className="w-5 h-5" />
            <span>NAAC Report</span>
          </button>
          <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors">
            <FileText className="w-5 h-5" />
            <span>NIRF Data</span>
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { 
            title: 'Total Activities', 
            value: currentTotal.toLocaleString(), 
            change: '+12%', 
            icon: TrendingUp,
            color: 'bg-blue-500'
          },
          { 
            title: 'Active Students', 
            value: '1,247', 
            change: '+8%', 
            icon: Users,
            color: 'bg-green-500'
          },
          { 
            title: 'Certifications', 
            value: totalActivities.certifications.toString(), 
            change: '+15%', 
            icon: Award,
            color: 'bg-purple-500'
          },
          { 
            title: 'Placement Ready', 
            value: '78%', 
            change: '+5%', 
            icon: TrendingUp,
            color: 'bg-orange-500'
          }
        ].map((metric, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${metric.color} rounded-lg flex items-center justify-center`}>
                <metric.icon className="w-6 h-6 text-white" />
              </div>
              <span className="text-green-600 text-sm font-medium">{metric.change}</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</h3>
            <p className="text-gray-600 text-sm">{metric.title}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Activity Trends */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Activity Trends</h3>
            <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
              <option>Last 6 months</option>
              <option>Last 12 months</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="certifications" fill="#3B82F6" />
              <Bar dataKey="competitions" fill="#10B981" />
              <Bar dataKey="volunteering" fill="#F97316" />
              <Bar dataKey="internships" fill="#8B5CF6" />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap justify-center space-x-4 mt-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded"></div>
              <span>Certifications</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span>Competitions</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-orange-500 rounded"></div>
              <span>Volunteering</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-purple-500 rounded"></div>
              <span>Internships</span>
            </div>
          </div>
        </div>

        {/* Department Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Department Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={departmentData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label={({name, percent}) => `${name}: ${(percent * 100).toFixed(0)}%`}
              >
                {departmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Placement Readiness */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Placement Readiness Trend</h3>
          <div className="text-sm text-gray-600">
            Based on certifications, skills, and activities
          </div>
        </div>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={placementData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis domain={[50, 100]} />
            <Tooltip formatter={(value) => [`${value}%`, 'Readiness']} />
            <Line 
              type="monotone" 
              dataKey="readiness" 
              stroke="#3B82F6" 
              strokeWidth={3}
              dot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Quick Export Options */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Quick Export Options</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              title: 'NAAC Accreditation Report',
              description: 'Comprehensive student activity data for NAAC submission',
              button: 'Generate NAAC Report'
            },
            {
              title: 'NIRF Ranking Data',
              description: 'Student participation metrics for NIRF ranking',
              button: 'Export NIRF Data'
            },
            {
              title: 'AICTE Annual Report',
              description: 'Student achievement summary for AICTE compliance',
              button: 'Create AICTE Report'
            }
          ].map((report, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <h4 className="font-semibold text-gray-900 mb-2">{report.title}</h4>
              <p className="text-sm text-gray-600 mb-4">{report.description}</p>
              <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg text-sm transition-colors">
                {report.button}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Analytics;