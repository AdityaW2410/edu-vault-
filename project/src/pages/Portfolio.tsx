import React, { useEffect, useState } from 'react';
import { Download, ExternalLink, Award, Trophy, Calendar, MapPin, Share2 } from 'lucide-react';
import { fetchProfile } from '../utils/auth';

const Portfolio: React.FC = () => {
  const [profile, setProfile] = useState<any>(null);
  useEffect(() => { fetchProfile().then(p => setProfile(p)); }, []);
  const studentInfo = {
    name: profile?.name || 'Student User',
    rollNo: 'CS2021001',
    course: 'Computer Science Engineering',
    year: '3rd Year',
    gpa: '8.7',
    email: profile?.email || '',
    phone: '',
    location: ''
  };

  const sections = {
    academics: [
      { title: 'Current GPA', value: '8.7/10.0', period: '2021-2024' },
      { title: 'Core Subjects', value: 'Data Structures, Algorithms, Web Development', period: 'Ongoing' }
    ],
    certifications: [
      { title: 'AWS Cloud Practitioner', issuer: 'Amazon Web Services', date: '2024-01', score: '85%' },
      { title: 'Google Analytics Certified', issuer: 'Google', date: '2023-12', score: '92%' },
      { title: 'React Developer Certification', issuer: 'Meta', date: '2023-11', score: '88%' }
    ],
    competitions: [
      { title: 'TechCrunch Disrupt Hackathon', position: '3rd Place', date: '2024-01', location: 'San Francisco' },
      { title: 'Google Code Jam', position: 'Top 500', date: '2023-10', location: 'Virtual' },
      { title: 'ACM Programming Contest', position: '1st Place', date: '2023-09', location: 'University' }
    ],
    leadership: [
      { title: 'Student Council Vice President', organization: 'University Student Body', period: '2023-2024' },
      { title: 'Tech Club President', organization: 'CS Department', period: '2022-2023' },
      { title: 'Peer Mentor', organization: 'First Year Students Program', period: '2022-2024' }
    ],
    volunteering: [
      { title: 'Local Food Bank Volunteer', hours: '120 hours', period: '2023-2024' },
      { title: 'Code for Good Mentor', hours: '80 hours', period: '2023-2024' },
      { title: 'Environmental Cleanup Drive', hours: '40 hours', period: '2023' }
    ]
  };

  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Portfolio</h1>
          <p className="text-gray-600">Your professional achievement showcase</p>
        </div>
        <div className="flex space-x-3">
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors">
            <Download className="w-5 h-5" />
            <span>Export PDF</span>
          </button>
          <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors">
            <Share2 className="w-5 h-5" />
            <span>Share Link</span>
          </button>
        </div>
      </div>

      {/* Student Profile Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl p-8 text-white mb-8">
        <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
          <div className="w-32 h-32 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
            <span className="text-4xl font-bold text-white">AJ</span>
          </div>
          <div className="text-center md:text-left flex-1">
            <h2 className="text-3xl font-bold mb-2">{studentInfo.name}</h2>
            <p className="text-xl text-blue-100 mb-4">{studentInfo.course}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="bg-white bg-opacity-10 rounded-lg p-3">
                <p className="text-blue-200">Roll Number</p>
                <p className="font-semibold">{studentInfo.rollNo}</p>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-3">
                <p className="text-blue-200">Current GPA</p>
                <p className="font-semibold">{studentInfo.gpa}/10.0</p>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-3">
                <p className="text-blue-200">Academic Year</p>
                <p className="font-semibold">{studentInfo.year}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-8">
        {/* Academic Performance */}
        <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Award className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Academic Performance</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sections.academics.map((item, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-gray-700 mb-1">{item.value}</p>
                <p className="text-sm text-gray-500">{item.period}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Award className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Certifications</h3>
          </div>
          <div className="space-y-4">
            {sections.certifications.map((cert, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-900">{cert.title}</h4>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">{cert.score}</span>
                </div>
                <p className="text-gray-600 mb-1">{cert.issuer}</p>
                <p className="text-sm text-gray-500">{cert.date}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Competitions */}
        <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Trophy className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Competitions</h3>
          </div>
          <div className="space-y-4">
            {sections.competitions.map((comp, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-900">{comp.title}</h4>
                  <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded text-sm">{comp.position}</span>
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{comp.date}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{comp.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Leadership */}
        <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Award className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Leadership Experience</h3>
          </div>
          <div className="space-y-4">
            {sections.leadership.map((role, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <h4 className="font-semibold text-gray-900 mb-2">{role.title}</h4>
                <p className="text-gray-600 mb-1">{role.organization}</p>
                <p className="text-sm text-gray-500">{role.period}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Volunteering */}
        <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <Award className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Community Service</h3>
          </div>
          <div className="space-y-4">
            {sections.volunteering.map((volunteer, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-900">{volunteer.title}</h4>
                  <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm">{volunteer.hours}</span>
                </div>
                <p className="text-sm text-gray-500">{volunteer.period}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Footer */}
      <div className="text-center py-8">
        <p className="text-gray-500 text-sm">
          Generated by Smart Student Hub • Last updated {new Date().toLocaleDateString()}
        </p>
      </div>
    </div>
  );
};

export default Portfolio;