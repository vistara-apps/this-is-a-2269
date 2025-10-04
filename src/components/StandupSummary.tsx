import React from 'react';
import { DashboardCard } from './DashboardCard';
import { MessageSquare, Clock, AlertTriangle, CheckCircle, User } from 'lucide-react';

const standupData = [
  {
    user: 'Sarah Chen',
    avatar: 'SC',
    completed: '✅ User authentication flow',
    inProgress: '🔄 Dashboard redesign',
    blockers: null,
    submittedAt: '9:15 AM'
  },
  {
    user: 'Mike Johnson',
    avatar: 'MJ',
    completed: '✅ API performance optimization',
    inProgress: '🔄 Database migration',
    blockers: '⚠️ Waiting for staging environment',
    submittedAt: '9:03 AM'
  },
  {
    user: 'Alex Rivera',
    avatar: 'AR',
    completed: '✅ Mobile responsive fixes',
    inProgress: '🔄 Testing automation',
    blockers: null,
    submittedAt: '8:45 AM'
  }
];

export function StandupSummary() {
  return (
    <DashboardCard>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MessageSquare className="w-5 h-5 text-wellness" />
            <h3 className="text-lg font-medium text-text">Today's Standup Summary</h3>
          </div>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-1 text-success">
              <CheckCircle className="w-4 h-4" />
              <span>3/5 submitted</span>
            </div>
            <div className="flex items-center space-x-1 text-warning">
              <AlertTriangle className="w-4 h-4" />
              <span>1 blocker</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {standupData.map((standup, index) => (
            <div key={index} className="border border-border rounded-lg p-4 hover:bg-surfaceElevated transition-colors duration-200">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-medium text-white">{standup.avatar}</span>
                </div>
                
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-text">{standup.user}</h4>
                    <div className="flex items-center space-x-1 text-xs text-textMuted">
                      <Clock className="w-3 h-3" />
                      <span>{standup.submittedAt}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-1 text-sm">
                    <div className="text-textMuted">
                      <span className="font-medium">Completed:</span> {standup.completed}
                    </div>
                    <div className="text-textMuted">
                      <span className="font-medium">In Progress:</span> {standup.inProgress}
                    </div>
                    {standup.blockers && (
                      <div className="text-warning">
                        <span className="font-medium">Blockers:</span> {standup.blockers}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <button className="text-primary hover:text-primaryHover text-sm font-medium transition-colors duration-200">
            View Full Standup History
          </button>
          <div className="text-xs text-textMuted">
            Next automated prompt: Tomorrow 9:00 AM
          </div>
        </div>
      </div>
    </DashboardCard>
  );
}