import React from 'react';
import { DashboardCard } from './DashboardCard';
import { Activity, Calendar, Users, Heart, Zap } from 'lucide-react';

const activities = [
  {
    type: 'pulse',
    icon: Heart,
    title: 'Weekly pulse survey sent',
    description: 'Mental health check-in for Development Team',
    time: '2 hours ago',
    color: 'mental'
  },
  {
    type: 'wellness',
    icon: Zap,
    title: 'Wellness session completed',
    description: 'Sarah booked meditation with Maya Patel',
    time: '4 hours ago',
    color: 'wellness'
  },
  {
    type: 'bonding',
    icon: Users,
    title: 'Team bonding activity started',
    description: 'Photo scavenger hunt is now live',
    time: '1 day ago',
    color: 'accent'
  },
  {
    type: 'standup',
    icon: Calendar,
    title: 'Standup summary generated',
    description: '5/5 team members submitted updates',
    time: '1 day ago',
    color: 'primary'
  }
];

export function ActivityFeed() {
  return (
    <DashboardCard variant="list">
      <div className="p-6 pb-4">
        <div className="flex items-center space-x-2">
          <Activity className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-medium text-text">Recent Activity</h3>
        </div>
      </div>

      <div className="space-y-0">
        {activities.map((activity, index) => {
          const Icon = activity.icon;
          return (
            <div key={index} className="flex items-start space-x-3 px-6 py-3 hover:bg-surfaceElevated transition-colors duration-200">
              <div className={`w-8 h-8 rounded-lg bg-${activity.color} bg-opacity-20 flex items-center justify-center flex-shrink-0 mt-0.5`}>
                <Icon className={`w-4 h-4 text-${activity.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-text">{activity.title}</p>
                <p className="text-xs text-textMuted mt-0.5">{activity.description}</p>
                <p className="text-xs text-textMuted mt-1">{activity.time}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-6 pt-4">
        <button className="text-primary hover:text-primaryHover text-sm font-medium transition-colors duration-200">
          View All Activity
        </button>
      </div>
    </DashboardCard>
  );
}