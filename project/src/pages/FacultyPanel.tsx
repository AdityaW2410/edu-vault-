import React, { useState } from 'react';
import { Search, Filter, CheckCircle, XCircle, MessageSquare, Calendar, User, Tag } from 'lucide-react';

const FacultyPanel: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubmission, setSelectedSubmission] = useState<number | null>(null);

  const submissions = [
    {
      id: 1,
      student: 'Student User',
      rollNo: 'CS2021001',
      title: 'AWS Cloud Practitioner Certification',
      category: 'Certifications',
      date: '2024-01-15',
      status: 'pending',
      description: 'Completed AWS Cloud Practitioner certification with score of 85%. This certification validates my understanding of AWS cloud fundamentals including compute, storage, networking, and security services.',
      department: 'Computer Science'
    },
    {
      id: 2,
      student: 'Sarah Davis',
      rollNo: 'IT2021025',
      title: 'Google I/O Extended Workshop',
      category: 'Workshops',
      date: '2024-01-14',
      status: 'pending',
      description: 'Attended Google I/O Extended workshop on Android development and Flutter. Learned about the latest updates in mobile development technologies.',
      department: 'Information Technology'
    },
    {
      id: 3,
      student: 'Mike Chen',
      rollNo: 'CS2021045',
      title: 'TechCrunch Disrupt Hackathon',
      category: 'Competitions',
      date: '2024-01-12',
      status: 'approved',
      description: 'Participated in TechCrunch Disrupt Hackathon and developed an AI-powered sustainability app. Our team secured 3rd place among 150+ teams.',
      department: 'Computer Science'
    }
  ];

  const filteredSubmissions = submissions.filter(submission => {
    const matchesSearch = submission.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         submission.student.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || submission.status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const handleApprove = (id: number) => {
    console.log('Approved submission:', id);
  };

  const handleReject = (id: number) => {
    console.log('Rejected submission:', id);
  };

  const handleSendForEdit = (id: number) => {
    console.log('Sent for edit:', id);
  };

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Faculty Approval Panel</h1>
        <p className="text-gray-600">Review and approve student activity submissions</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Pending Review', count: 12, color: 'bg-yellow-500', textColor: 'text-yellow-600' },
          { label: 'Approved Today', count: 8, color: 'bg-green-500', textColor: 'text-green-600' },
          { label: 'Rejected', count: 3, color: 'bg-red-500', textColor: 'text-red-600' },
          { label: 'Total Reviewed', count: 156, color: 'bg-blue-500', textColor: 'text-blue-600' }
        ].map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.count}</p>
              </div>
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                <div className="w-6 h-6 bg-white rounded-full" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex flex-col lg:flex-row space-y-4 lg:space-y-0 lg:space-x-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by student name or activity title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex space-x-4">
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-3 rounded-lg flex items-center space-x-2 transition-colors">
              <Filter className="w-5 h-5" />
              <span>More Filters</span>
            </button>
          </div>
        </div>
      </div>

      {/* Submissions List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="divide-y divide-gray-100">
          {filteredSubmissions.map((submission) => (
            <div key={submission.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between space-y-4 lg:space-y-0">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{submission.student}</h3>
                      <p className="text-sm text-gray-500">{submission.rollNo} | {submission.department}</p>
                    </div>
                  </div>
                  
                  <h4 className="text-lg font-medium text-gray-900 mb-2">{submission.title}</h4>
                  
                  <div className="flex flex-wrap items-center space-x-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center space-x-1">
                      <Tag className="w-4 h-4" />
                      <span>{submission.category}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{submission.date}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{submission.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      submission.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      submission.status === 'approved' ? 'bg-green-100 text-green-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {submission.status}
                    </span>
                    
                    {submission.status === 'pending' && (
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleApprove(submission.id)}
                          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center space-x-1 text-sm transition-colors"
                        >
                          <CheckCircle className="w-4 h-4" />
                          <span>Approve</span>
                        </button>
                        <button
                          onClick={() => handleSendForEdit(submission.id)}
                          className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center space-x-1 text-sm transition-colors"
                        >
                          <MessageSquare className="w-4 h-4" />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => handleReject(submission.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center space-x-1 text-sm transition-colors"
                        >
                          <XCircle className="w-4 h-4" />
                          <span>Reject</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {filteredSubmissions.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No submissions found</h3>
          <p className="text-gray-500">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
};

export default FacultyPanel;