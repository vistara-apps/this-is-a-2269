import React from 'react';
import { DashboardCard } from './DashboardCard';
import { Calendar, Clock, Users, Star, Play, Trophy, CheckCircle } from 'lucide-react';

interface ActivityCardProps {
  activity: {
    id: number;
    title: string;
    description: string;
    category: string;
    duration: string;
    scheduledDate?: string;
    participantsCount?: number;
    totalTeamSize?: number;
    difficulty?: string;
    status?: string;
  };
  variant?: 'upcoming' | 'active' | 'complete';
  onClick?: () => void;
}

export function ActivityCard({ activity, variant = 'upcoming', onClick }: ActivityCardProps) {
  const getDifficultyColor = (difficulty?: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-success';
      case 'Medium': return 'text-warning';
      case 'Hard': return 'text-error';
      default: return 'text-textMuted';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Creative': return 'bg-accent bg-opacity-20 text-accent';
      case 'Competitive': return 'bg-primary bg-opacity-20 text-primary';
      case 'Social': return 'bg-wellness bg-opacity-20 text-wellness';
      default: return 'bg-surfaceElevated text-textMuted';
    }
  };

  if (variant === 'active') {
    return (
      <DashboardCard>
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(activity.category)}`}>
                  {activity.category}
                </span>
                <span className="px-2 py-1 bg-success bg-opacity-20 text-success text-xs font-medium rounded-full">
                  Active
                </span>
              </div>
              <h2 className="text-xl font-semibold text-text mb-1">{activity.title}</h2>
              <p className="text-textMuted text-sm">{activity.description}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center space-x-2 text-textMuted">
              <Clock className="w-4 h-4" />
              <span>{activity.duration}</span>
            </div>
            <div className="flex items-center space-x-2 text-textMuted">
              <Users className="w-4 h-4" />
              <span>{activity.participantsCount}/{activity.totalTeamSize} joined</span>
            </div>
          </div>

          <div className="bg-accent bg-opacity-10 border border-accent border-opacity-30 rounded-lg p-3">
            <div className="flex items-center space-x-2 text-accent text-sm font-medium">
              <Trophy className="w-4 h-4" />
              <span>Active until {activity.endDate}</span>
            </div>
          </div>
        </div>
      </DashboardCard>
    );
  }

  return (
    <DashboardCard className="cursor-pointer hover:shadow-elevated transition-all duration-200">
      <div onClick={onClick} className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(activity.category)}`}>
                {activity.category}
              </span>
              {activity.difficulty && (
                <span className={`text-xs font-medium ${getDifficultyColor(activity.difficulty)}`}>
                  {activity.difficulty}
                </span>
              )}
            </div>
            <h3 className="font-medium text-text mb-1">{activity.title}</h3>
            <p className="text-textMuted text-sm">{activity.description}</p>
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center space-x-2 text-textMuted">
            <Clock className="w-4 h-4" />
            <span>{activity.duration}</span>
          </div>
          {activity.scheduledDate && (
            <div className="flex items-center space-x-2 text-textMuted">
              <Calendar className="w-4 h-4" />
              <span>Scheduled for {activity.scheduledDate}</span>
            </div>
          )}
        </div>

        {variant === 'upcoming' && (
          <div className="pt-2 border-t border-border">
            <div className="flex items-center justify-between">
              <span className="text-xs text-textMuted">Auto-starts on schedule</span>
              <Play className="w-4 h-4 text-primary" />
            </div>
          </div>
        )}

        {variant === 'complete' && (
          <div className="pt-2 border-t border-border">
            <div className="flex items-center justify-between">
              <span className="text-xs text-success">Completed</span>
              <CheckCircle className="w-4 h-4 text-success" />
            </div>
          </div>
        )}
      </div>
    </DashboardCard>
  );
}