import React, { useState } from 'react';
import { DashboardCard } from './DashboardCard';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Heart, 
  Download, 
  Calendar,
  Filter,
  Share
} from 'lucide-react';

const engagementData = [
  { month: 'Jan', pulseResponse: 85, standupCompletion: 92, wellnessBookings: 23, bondingParticipation: 78 },
  { month: 'Feb', pulseResponse: 88, standupCompletion: 89, wellnessBookings: 31, bondingParticipation: 82 },
  { month: 'Mar', pulseResponse: 91, standupCompletion: 94, wellnessBookings: 28, bondingParticipation: 85 },
  { month: 'Apr', pulseResponse: 87, standupCompletion: 91, wellnessBookings: 34, bondingParticipation: 79 },
  { month: 'May', pulseResponse: 93, standupCompletion: 96, wellnessBookings: 42, bondingParticipation: 88 },
  { month: 'Jun', pulseResponse: 90, standupCompletion: 93, wellnessBookings: 38, bondingParticipation: 91 }
];

const sentimentTrend = [
  { week: 'W1', score: 3.8, participants: 45 },
  { week: 'W2', score: 4.1, participants: 47 },
  { week: 'W3', score: 3.9, participants: 44 },
  { week: 'W4', score: 4.3, participants: 48 },
  { week: 'W5', score: 4.2, participants: 46 },
  { week: 'W6', score: 4.5, participants: 49 }
];

const wellnessCategories = [
  { name: 'Meditation', value: 40, color: 'hsl(280, 60%, 65%)' },
  { name: 'Yoga', value: 25, color: 'hsl(160, 60%, 50%)' },
  { name: 'Fitness', value: 20, color: 'hsl(260, 85%, 60%)' },
  { name: 'Nutrition', value: 15, color: 'hsl(340, 82%, 62%)' }
];

const teamHealth = [
  { metric: 'Low Stress', value: 65, color: 'hsl(142, 71%, 45%)' },
  { metric: 'Moderate Stress', value: 28, color: 'hsl(38, 92%, 50%)' },
  { metric: 'High Stress', value: 7, color: 'hsl(0, 84%, 60%)' }
];

export function Analytics() {
  const [timeRange, setTimeRange] = useState('6m');
  const [selectedMetric, setSelectedMetric] = useState('engagement');

  const exportReport = () => {
    // Mock export functionality
    console.log('Exporting analytics report...');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-text">Wellbeing Analytics</h1>
          <p className="text-textMuted mt-1">Real-time insights into team health and engagement</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-surfaceElevated text-text rounded-lg hover:bg-opacity-80 transition-colors">
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-surfaceElevated text-text rounded-lg hover:bg-opacity-80 transition-colors">
            <Share className="w-4 h-4" />
            <span>Share</span>
          </button>
          <button
            onClick={exportReport}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primaryHover transition-colors flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Time Range Selector */}
      <div className="flex items-center space-x-4">
        <span className="text-sm font-medium text-text">Time Range:</span>
        <div className="flex space-x-1">
          {[
            { id: '1m', label: '1M' },
            { id: '3m', label: '3M' },
            { id: '6m', label: '6M' },
            { id: '1y', label: '1Y' }
          ].map((range) => (
            <button
              key={range.id}
              onClick={() => setTimeRange(range.id)}
              className={`px-3 py-1 text-sm rounded-md transition-colors duration-200 ${
                timeRange === range.id
                  ? 'bg-primary text-white'
                  : 'bg-surfaceElevated text-textMuted hover:text-text'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Overall Health Score', value: '82/100', change: '+5%', icon: Heart, color: 'mental' },
          { title: 'Engagement Rate', value: '93%', change: '+3%', icon: Users, color: 'primary' },
          { title: 'Wellness Utilization', value: '67%', change: '+12%', icon: TrendingUp, color: 'wellness' },
          { title: 'Team Participation', value: '89%', change: '+7%', icon: BarChart3, color: 'accent' }
        ].map((metric, index) => {
          const Icon = metric.icon;
          return (
            <DashboardCard key={index} variant="metric">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-textMuted text-sm font-medium">{metric.title}</p>
                  <p className="text-2xl font-semibold text-text mt-1">{metric.value}</p>
                  <div className="flex items-center space-x-1 mt-2">
                    <TrendingUp className="w-4 h-4 text-success" />
                    <span className="text-success text-sm font-medium">{metric.change}</span>
                    <span className="text-textMuted text-sm">vs last period</span>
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

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Engagement Trends */}
        <DashboardCard variant="chart">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-medium text-text">Engagement Trends</h3>
              <p className="text-textMuted text-sm">Monthly participation across all activities</p>
            </div>
            
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={engagementData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 8%, 18%)" />
                  <XAxis 
                    dataKey="month" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'hsl(240, 5%, 64%)', fontSize: 12 }}
                  />
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'hsl(240, 5%, 64%)', fontSize: 12 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="pulseResponse" 
                    stroke="hsl(280, 60%, 65%)" 
                    strokeWidth={3}
                    dot={{ fill: 'hsl(280, 60%, 65%)', strokeWidth: 2, r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="standupCompletion" 
                    stroke="hsl(160, 60%, 50%)" 
                    strokeWidth={3}
                    dot={{ fill: 'hsl(160, 60%, 50%)', strokeWidth: 2, r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="bondingParticipation" 
                    stroke="hsl(340, 82%, 62%)" 
                    strokeWidth={3}
                    dot={{ fill: 'hsl(340, 82%, 62%)', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="flex items-center justify-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-mental rounded-full"></div>
                <span className="text-textMuted">Pulse Response</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-wellness rounded-full"></div>
                <span className="text-textMuted">Standup Completion</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-accent rounded-full"></div>
                <span className="text-textMuted">Bonding Participation</span>
              </div>
            </div>
          </div>
        </DashboardCard>

        {/* Team Sentiment */}
        <DashboardCard variant="chart">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-medium text-text">Team Sentiment Score</h3>
              <p className="text-textMuted text-sm">Weekly mental health pulse results</p>
            </div>
            
            <div className="h-80">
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
                    domain={[3, 5]}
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
                <span className="text-sm text-textMuted">Current Average</span>
                <span className="text-lg font-semibold text-mental">4.5/5.0</span>
              </div>
              <div className="text-xs text-textMuted mt-1">
                Based on 49 responses this week
              </div>
            </div>
          </div>
        </DashboardCard>
      </div>

      {/* Secondary Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Wellness Categories */}
        <DashboardCard variant="chart">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-medium text-text">Wellness Session Distribution</h3>
              <p className="text-textMuted text-sm">Popular wellness categories this month</p>
            </div>
            
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={wellnessCategories}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {wellnessCategories.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {wellnessCategories.map((category, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: category.color }}
                  ></div>
                  <span className="text-sm text-textMuted">{category.name}</span>
                  <span className="text-sm font-medium text-text">{category.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </DashboardCard>

        {/* Stress Levels */}
        <DashboardCard variant="chart">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-medium text-text">Team Stress Distribution</h3>
              <p className="text-textMuted text-sm">Current stress levels across the team</p>
            </div>
            
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={teamHealth} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 8%, 18%)" />
                  <XAxis 
                    type="number"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'hsl(240, 5%, 64%)', fontSize: 12 }}
                  />
                  <YAxis 
                    type="category"
                    dataKey="metric"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'hsl(240, 5%, 64%)', fontSize: 12 }}
                    width={100}
                  />
                  <Bar 
                    dataKey="value" 
                    fill="hsl(160, 60%, 50%)"
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-success bg-opacity-10 border border-success border-opacity-30 rounded-lg p-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-textMuted">Health Status</span>
                <span className="text-lg font-semibold text-success">Good</span>
              </div>
              <div className="text-xs text-textMuted mt-1">
                65% of team reporting low stress levels
              </div>
            </div>
          </div>
        </DashboardCard>
      </div>

      {/* Insights and Recommendations */}
      <DashboardCard>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-medium text-text">AI-Powered Insights</h3>
            <p className="text-textMuted text-sm">Automated analysis and recommendations</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-success bg-opacity-10 border border-success border-opacity-30 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <TrendingUp className="w-5 h-5 text-success" />
                <h4 className="font-medium text-success">Positive Trend</h4>
              </div>
              <p className="text-sm text-textMuted">
                Team engagement has increased 12% this quarter. Wellness program showing strong ROI.
              </p>
            </div>
            
            <div className="bg-warning bg-opacity-10 border border-warning border-opacity-30 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Heart className="w-5 h-5 text-warning" />
                <h4 className="font-medium text-warning">Action Needed</h4>
              </div>
              <p className="text-sm text-textMuted">
                3 team members showing decreased pulse scores. Consider one-on-one check-ins.
              </p>
            </div>
            
            <div className="bg-primary bg-opacity-10 border border-primary border-opacity-30 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <BarChart3 className="w-5 h-5 text-primary" />
                <h4 className="font-medium text-primary">Recommendation</h4>
              </div>
              <p className="text-sm text-textMuted">
                Meditation sessions have highest satisfaction. Consider increasing frequency.
              </p>
            </div>
          </div>
        </div>
      </DashboardCard>
    </div>
  );
}