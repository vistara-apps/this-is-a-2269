import React from 'react';
import { DashboardCard } from './DashboardCard';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, Area, AreaChart } from 'recharts';

const weeklyData = [
  { day: 'Mon', engagement: 85, wellness: 12, standups: 42 },
  { day: 'Tue', engagement: 90, wellness: 8, standups: 45 },
  { day: 'Wed', engagement: 78, wellness: 15, standups: 38 },
  { day: 'Thu', engagement: 95, wellness: 20, standups: 47 },
  { day: 'Fri', engagement: 88, wellness: 18, standups: 44 },
  { day: 'Sat', engagement: 65, wellness: 25, standups: 12 },
  { day: 'Sun', engagement: 45, wellness: 22, standups: 8 },
];

const sentimentTrend = [
  { week: 'W1', score: 72 },
  { week: 'W2', score: 75 },
  { week: 'W3', score: 68 },
  { week: 'W4', score: 78 },
  { week: 'W5', score: 82 },
];

export function TeamMetrics() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <DashboardCard variant="chart">
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-medium text-text">Weekly Activity</h3>
            <p className="text-textMuted text-sm">Team engagement and participation</p>
          </div>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 8%, 18%)" />
                <XAxis 
                  dataKey="day" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'hsl(240, 5%, 64%)', fontSize: 12 }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'hsl(240, 5%, 64%)', fontSize: 12 }}
                />
                <Bar dataKey="engagement" fill="hsl(260, 85%, 60%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="standups" fill="hsl(160, 60%, 50%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-center space-x-6 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <span className="text-textMuted">Engagement %</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-wellness rounded-full"></div>
              <span className="text-textMuted">Standups</span>
            </div>
          </div>
        </div>
      </DashboardCard>

      <DashboardCard variant="chart">
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-medium text-text">Team Sentiment Trend</h3>
            <p className="text-textMuted text-sm">Mental health score over time</p>
          </div>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sentimentTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 8%, 18%)" />
                <XAxis 
                  dataKey="week" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'hsl(240, 5%, 64%)', fontSize: 12 }}
                />
                <YAxis 
                  domain={[60, 90]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'hsl(240, 5%, 64%)', fontSize: 12 }}
                />
                <Area 
                  type="monotone" 
                  dataKey="score" 
                  stroke="hsl(280, 60%, 65%)" 
                  fill="hsl(280, 60%, 65%)" 
                  fillOpacity={0.2}
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-mental bg-opacity-10 border border-mental border-opacity-30 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-textMuted">Current Score</span>
              <span className="text-lg font-semibold text-mental">82/100</span>
            </div>
            <div className="text-xs text-textMuted mt-1">
              +4 points from last week
            </div>
          </div>
        </div>
      </DashboardCard>
    </div>
  );
}