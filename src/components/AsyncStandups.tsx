import React, { useState } from 'react';
import { DashboardCard } from './DashboardCard';
import { MessageSquare, Send, Clock, CheckCircle, AlertTriangle, Users, Calendar } from 'lucide-react';

interface StandupEntry {
  id: number;
  user: string;
  avatar: string;
  completed: string;
  inProgress: string;
  blockers: string;
  submittedAt: string;
  date: string;
}

const mockStandupData: StandupEntry[] = [
  {
    id: 1,
    user: 'Sarah Chen',
    avatar: 'SC',
    completed: 'Finished user authentication API endpoints',
    inProgress: 'Working on password reset flow',
    blockers: '',
    submittedAt: '9:15 AM',
    date: 'Today'
  },
  {
    id: 2,
    user: 'Mike Johnson',
    avatar: 'MJ',
    completed: 'Deployed staging environment updates',
    inProgress: 'Database migration for user profiles',
    blockers: 'Waiting for DevOps team to provision new Redis instance',
    submittedAt: '9:03 AM',
    date: 'Today'
  },
  {
    id: 3,
    user: 'Alex Rivera',
    avatar: 'AR',
    completed: 'Fixed mobile responsive issues on dashboard',
    inProgress: 'Adding automated testing for core user flows',
    blockers: '',
    submittedAt: '8:45 AM',
    date: 'Today'
  }
];

export function AsyncStandups() {
  const [standupEntries, setStandupEntries] = useState<StandupEntry[]>(mockStandupData);
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const [formData, setFormData] = useState({
    completed: '',
    inProgress: '',
    blockers: ''
  });

  const handleSubmit = () => {
    const newEntry: StandupEntry = {
      id: Date.now(),
      user: 'John Doe',
      avatar: 'JD',
      completed: formData.completed,
      inProgress: formData.inProgress,
      blockers: formData.blockers,
      submittedAt: new Date().toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
      }),
      date: 'Today'
    };

    setStandupEntries([newEntry, ...standupEntries]);
    setFormData({ completed: '', inProgress: '', blockers: '' });
    setShowSubmitForm(false);
  };

  const entriesWithBlockers = standupEntries.filter(entry => entry.blockers);
  const completionRate = Math.round((standupEntries.length / 5) * 100); // Assuming 5 team members

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-text">Async Standups</h1>
          <p className="text-textMuted mt-1">Daily team updates without the meetings</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-surfaceElevated text-text rounded-lg hover:bg-opacity-80 transition-colors">
            <Calendar className="w-4 h-4" />
            <span>View History</span>
          </button>
          <button
            onClick={() => setShowSubmitForm(true)}
            className="px-4 py-2 bg-wellness text-white rounded-lg hover:bg-opacity-90 transition-colors flex items-center space-x-2"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Submit Update</span>
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <DashboardCard variant="metric">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-textMuted text-sm font-medium">Completion Rate</p>
              <p className="text-2xl font-semibold text-text mt-1">{completionRate}%</p>
              <p className="text-success text-sm mt-1">3/5 submitted today</p>
            </div>
            <div className="p-3 rounded-xl bg-wellness bg-opacity-20">
              <CheckCircle className="w-6 h-6 text-wellness" />
            </div>
          </div>
        </DashboardCard>

        <DashboardCard variant="metric">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-textMuted text-sm font-medium">Active Blockers</p>
              <p className="text-2xl font-semibold text-text mt-1">{entriesWithBlockers.length}</p>
              <p className="text-warning text-sm mt-1">Needs attention</p>
            </div>
            <div className="p-3 rounded-xl bg-warning bg-opacity-20">
              <AlertTriangle className="w-6 h-6 text-warning" />
            </div>
          </div>
        </DashboardCard>

        <DashboardCard variant="metric">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-textMuted text-sm font-medium">Team Size</p>
              <p className="text-2xl font-semibold text-text mt-1">5</p>
              <p className="text-primary text-sm mt-1">Development team</p>
            </div>
            <div className="p-3 rounded-xl bg-primary bg-opacity-20">
              <Users className="w-6 h-6 text-primary" />
            </div>
          </div>
        </DashboardCard>
      </div>

      {/* Submit Form */}
      {showSubmitForm && (
        <DashboardCard>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-text">Submit Your Standup</h3>
              <button
                onClick={() => setShowSubmitForm(false)}
                className="text-textMuted hover:text-text transition-colors duration-200"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  What did you complete yesterday?
                </label>
                <textarea
                  value={formData.completed}
                  onChange={(e) => setFormData({ ...formData, completed: e.target.value })}
                  placeholder="E.g., Finished user authentication API, Fixed mobile responsive issues..."
                  rows={3}
                  className="w-full p-3 bg-surfaceElevated border border-border rounded-lg text-text placeholder-textMuted focus:border-wellness focus:outline-none transition-colors duration-200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  What are you working on today?
                </label>
                <textarea
                  value={formData.inProgress}
                  onChange={(e) => setFormData({ ...formData, inProgress: e.target.value })}
                  placeholder="E.g., Starting password reset flow, Database migration for user profiles..."
                  rows={3}
                  className="w-full p-3 bg-surfaceElevated border border-border rounded-lg text-text placeholder-textMuted focus:border-wellness focus:outline-none transition-colors duration-200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Any blockers or challenges? (Optional)
                </label>
                <textarea
                  value={formData.blockers}
                  onChange={(e) => setFormData({ ...formData, blockers: e.target.value })}
                  placeholder="E.g., Waiting for staging environment, Need design approval..."
                  rows={2}
                  className="w-full p-3 bg-surfaceElevated border border-border rounded-lg text-text placeholder-textMuted focus:border-wellness focus:outline-none transition-colors duration-200"
                />
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowSubmitForm(false)}
                className="flex-1 py-3 px-4 bg-surfaceElevated text-text rounded-lg hover:bg-opacity-80 transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={!formData.completed || !formData.inProgress}
                className="flex-1 flex items-center justify-center space-x-2 py-3 px-4 bg-wellness text-white rounded-lg hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              >
                <Send className="w-4 h-4" />
                <span>Submit Update</span>
              </button>
            </div>
          </div>
        </DashboardCard>
      )}

      {/* Standup Entries */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-medium text-text">Today's Updates</h2>
          <div className="flex items-center space-x-2 text-sm text-textMuted">
            <Clock className="w-4 h-4" />
            <span>Last update: 9:15 AM</span>
          </div>
        </div>

        {standupEntries.map((entry) => (
          <DashboardCard key={entry.id}>
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-medium text-white">{entry.avatar}</span>
              </div>
              
              <div className="flex-1 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-text">{entry.user}</h4>
                  <div className="flex items-center space-x-1 text-xs text-textMuted">
                    <Clock className="w-3 h-3" />
                    <span>{entry.submittedAt}</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="bg-surfaceElevated rounded-lg p-3">
                    <h5 className="text-sm font-medium text-success mb-1">✅ Completed</h5>
                    <p className="text-sm text-textMuted">{entry.completed}</p>
                  </div>
                  
                  <div className="bg-surfaceElevated rounded-lg p-3">
                    <h5 className="text-sm font-medium text-primary mb-1">🔄 In Progress</h5>
                    <p className="text-sm text-textMuted">{entry.inProgress}</p>
                  </div>
                  
                  {entry.blockers && (
                    <div className="bg-warning bg-opacity-10 border border-warning border-opacity-30 rounded-lg p-3">
                      <h5 className="text-sm font-medium text-warning mb-1">⚠️ Blockers</h5>
                      <p className="text-sm text-textMuted">{entry.blockers}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </DashboardCard>
        ))}
      </div>

      {/* AI Summary */}
      <DashboardCard>
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-primary bg-opacity-20 flex items-center justify-center">
              <MessageSquare className="w-4 h-4 text-primary" />
            </div>
            <h3 className="text-lg font-medium text-text">AI Team Summary</h3>
          </div>
          
          <div className="bg-surfaceElevated rounded-lg p-4">
            <div className="space-y-3 text-sm">
              <div>
                <h4 className="font-medium text-text mb-1">🚀 Team Velocity</h4>
                <p className="text-textMuted">Strong progress on user authentication and mobile improvements. Team completed 3 major tasks yesterday.</p>
              </div>
              
              <div>
                <h4 className="font-medium text-text mb-1">⚠️ Attention Needed</h4>
                <p className="text-textMuted">Mike is blocked on Redis provisioning - DevOps team should be notified.</p>
              </div>
              
              <div>
                <h4 className="font-medium text-text mb-1">📊 Today's Focus</h4>
                <p className="text-textMuted">Team is focusing on backend improvements (database migration, password reset) and testing automation.</p>
              </div>
            </div>
          </div>
        </div>
      </DashboardCard>
    </div>
  );
}