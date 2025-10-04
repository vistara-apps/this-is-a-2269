import React from 'react';
import { DashboardCard } from './DashboardCard';
import { PulseWidget } from './PulseWidget';
import { StandupSummary } from './StandupSummary';
import { WellnessStats } from './WellnessStats';
import { TeamMetrics } from './TeamMetrics';
import { ActivityFeed } from './ActivityFeed';
import { 
  TrendingUp, 
  Users, 
  Heart, 
  Zap,
  ArrowUpRight,
  Calendar,
  MessageSquare
} from 'lucide-react';

export function Dashboard() {
  const metrics = [
    {
      title: 'Team Health Score',
      value: '78%',
      change: '+5%',
      trend: 'up',
      icon: Heart,
      color: 'mental'
    },
    {
      title: 'Active Users',
      value: '47',
      change: '+12%',
      trend: 'up',
      icon: Users,
      color: 'primary'
    },
    {
      title: 'Wellness Sessions',
      value: '23',
      change: '+8%',
      trend: 'up',
      icon: Zap,
      color: 'wellness'
    },
    {
      title: 'Engagement Rate',
      value: '92%',
      change: '+3%',
      trend: 'up',
      icon: TrendingUp,
      color: 'success'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-text">Dashboard</h1>
          <p className="text-textMuted mt-1">Monitor your team's wellbeing and productivity</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="px-4 py-2 bg-surfaceElevated text-text rounded-lg hover:bg-opacity-80 transition-colors flex items-center space-x-2">
            <Calendar className="w-4 h-4" />
            <span>This Week</span>
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primaryHover transition-colors flex items-center space-x-2">
            <MessageSquare className="w-4 h-4" />
            <span>Send Pulse</span>
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <DashboardCard key={index} variant="metric">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-textMuted text-sm font-medium">{metric.title}</p>
                  <p className="text-2xl font-semibold text-text mt-1">{metric.value}</p>
                  <div className="flex items-center space-x-1 mt-2">
                    <ArrowUpRight className="w-4 h-4 text-success" />
                    <span className="text-success text-sm font-medium">{metric.change}</span>
                    <span className="text-textMuted text-sm">vs last week</span>
                  </div>
                </div>
                <div className={`p-3 rounded-xl bg-${metric.color} bg-opacity-20`}>
                  <Icon className={`w-6 h-6 text-${metric.color}`} />
                </div>
              </div>
            </DashboardCard>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          <TeamMetrics />
          <StandupSummary />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <PulseWidget />
          <WellnessStats />
          <ActivityFeed />
        </div>
      </div>
    </div>
  );
}