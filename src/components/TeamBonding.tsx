import React, { useState } from 'react';
import { DashboardCard } from './DashboardCard';
import { ActivityCard } from './ActivityCard';
import { Users, Trophy, Calendar, Clock, Star, Play, CheckCircle, Timer } from 'lucide-react';

const activeActivity = {
  id: 1,
  title: 'Winter Photo Scavenger Hunt',
  description: 'Find and photograph items from our winter-themed list. Share your creativity!',
  category: 'Creative',
  duration: '15-30 min',
  participantsCount: 12,
  totalTeamSize: 15,
  endDate: '2024-01-20',
  status: 'active',
  leaderboard: [
    { name: 'Sarah Chen', avatar: 'SC', score: 8, completed: true },
    { name: 'Mike Johnson', avatar: 'MJ', score: 6, completed: true },
    { name: 'Alex Rivera', avatar: 'AR', score: 5, completed: false },
    { name: 'Lisa Wong', avatar: 'LW', score: 4, completed: false },
    { name: 'John Doe', avatar: 'JD', score: 0, completed: false }
  ],
  prompts: [
    { id: 1, text: 'A warm drink that makes you happy', completed: false },
    { id: 2, text: 'Something cozy in your workspace', completed: false },
    { id: 3, text: 'Winter weather outside your window', completed: true },
    { id: 4, text: 'Your favorite winter comfort food', completed: false },
    { id: 5, text: 'A book you want to read by the fireplace', completed: false },
    { id: 6, text: 'Something that reminds you of the holidays', completed: false },
    { id: 7, text: 'A winter activity you love', completed: false },
    { id: 8, text: 'Your coziest winter clothing item', completed: false }
  ]
};

const upcomingActivities = [
  {
    id: 2,
    title: 'Team Trivia Challenge',
    description: 'Test your knowledge in tech, pop culture, and random fun facts',
    category: 'Competitive',
    duration: '20 min',
    scheduledDate: '2024-02-01',
    difficulty: 'Medium'
  },
  {
    id: 3,
    title: 'Collaborative Playlist Building',
    description: 'Everyone adds their favorite work-from-home songs',
    category: 'Creative',
    duration: '10 min',
    scheduledDate: '2024-02-15',
    difficulty: 'Easy'
  },
  {
    id: 4,
    title: 'Virtual Coffee Chat Bingo',
    description: 'Fun conversation starters for team coffee breaks',
    category: 'Social',
    duration: '15 min',
    scheduledDate: '2024-03-01',
    difficulty: 'Easy'
  }
];

export function TeamBonding() {
  const [activeTab, setActiveTab] = useState<'current' | 'upcoming' | 'completed'>('current');
  const [showParticipation, setShowParticipation] = useState(false);
  const [userSubmissions, setUserSubmissions] = useState<Record<number, string>>({
    3: 'https://example.com/winter-window.jpg' // Mock completed item
  });

  const handleSubmitPhoto = (promptId: number, photoUrl: string) => {
    setUserSubmissions(prev => ({ ...prev, [promptId]: photoUrl }));
    // Update the prompts completion status
    activeActivity.prompts = activeActivity.prompts.map(prompt => 
      prompt.id === promptId ? { ...prompt, completed: true } : prompt
    );
  };

  const participationRate = Math.round((activeActivity.participantsCount / activeActivity.totalTeamSize) * 100);
  const userScore = Object.keys(userSubmissions).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-text">Team Bonding</h1>
          <p className="text-textMuted mt-1">Zero-prep activities to build team connections</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-surfaceElevated text-text rounded-lg hover:bg-opacity-80 transition-colors">
            <Calendar className="w-4 h-4" />
            <span>Schedule Activity</span>
          </button>
          <button className="px-4 py-2 bg-accent text-white rounded-lg hover:bg-opacity-90 transition-colors flex items-center space-x-2">
            <Trophy className="w-4 h-4" />
            <span>View Achievements</span>
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <DashboardCard variant="metric">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-textMuted text-sm font-medium">Participation Rate</p>
              <p className="text-2xl font-semibold text-text mt-1">{participationRate}%</p>
              <p className="text-accent text-sm mt-1">{activeActivity.participantsCount}/{activeActivity.totalTeamSize} members</p>
            </div>
            <div className="p-3 rounded-xl bg-accent bg-opacity-20">
              <Users className="w-6 h-6 text-accent" />
            </div>
          </div>
        </DashboardCard>

        <DashboardCard variant="metric">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-textMuted text-sm font-medium">Your Score</p>
              <p className="text-2xl font-semibold text-text mt-1">{userScore}/8</p>
              <p className="text-success text-sm mt-1">Items completed</p>
            </div>
            <div className="p-3 rounded-xl bg-success bg-opacity-20">
              <Star className="w-6 h-6 text-success" />
            </div>
          </div>
        </DashboardCard>

        <DashboardCard variant="metric">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-textMuted text-sm font-medium">Time Remaining</p>
              <p className="text-2xl font-semibold text-text mt-1">3 days</p>
              <p className="text-warning text-sm mt-1">Until Jan 20</p>
            </div>
            <div className="p-3 rounded-xl bg-warning bg-opacity-20">
              <Timer className="w-6 h-6 text-warning" />
            </div>
          </div>
        </DashboardCard>

        <DashboardCard variant="metric">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-textMuted text-sm font-medium">Avg Engagement</p>
              <p className="text-2xl font-semibold text-text mt-1">18 min</p>
              <p className="text-primary text-sm mt-1">Per participant</p>
            </div>
            <div className="p-3 rounded-xl bg-primary bg-opacity-20">
              <Clock className="w-6 h-6 text-primary" />
            </div>
          </div>
        </DashboardCard>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-border">
        <nav className="flex space-x-8">
          {[
            { id: 'current', label: 'Current Activity', count: 1 },
            { id: 'upcoming', label: 'Upcoming', count: 3 },
            { id: 'completed', label: 'Completed', count: 7 }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 py-3 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                activeTab === tab.id
                  ? 'border-accent text-accent'
                  : 'border-transparent text-textMuted hover:text-text hover:border-border'
              }`}
            >
              <span>{tab.label}</span>
              <span className="px-2 py-0.5 bg-surfaceElevated text-xs rounded-full">
                {tab.count}
              </span>
            </button>
          ))}
        </nav>
      </div>

      {/* Current Activity */}
      {activeTab === 'current' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Activity Details */}
          <div className="lg:col-span-2 space-y-6">
            <ActivityCard activity={activeActivity} variant="active" />

            {/* Scavenger Hunt Items */}
            <DashboardCard>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-text">Photo Hunt Items</h3>
                  <div className="text-sm text-textMuted">
                    {userScore}/8 completed
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeActivity.prompts.map((prompt) => {
                    const isCompleted = userSubmissions[prompt.id];
                    return (
                      <div
                        key={prompt.id}
                        className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                          isCompleted
                            ? 'border-success bg-success bg-opacity-10'
                            : 'border-border hover:border-accent'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <p className="text-sm text-text flex-1">{prompt.text}</p>
                          {isCompleted && (
                            <CheckCircle className="w-5 h-5 text-success flex-shrink-0 ml-2" />
                          )}
                        </div>
                        
                        {isCompleted ? (
                          <div className="text-xs text-success font-medium">
                            ✓ Submitted
                          </div>
                        ) : (
                          <button
                            onClick={() => handleSubmitPhoto(prompt.id, `https://example.com/photo-${prompt.id}.jpg`)}
                            className="text-xs text-accent hover:text-opacity-80 font-medium transition-colors duration-200"
                          >
                            Upload Photo →
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </DashboardCard>
          </div>

          {/* Leaderboard */}
          <div>
            <DashboardCard>
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Trophy className="w-5 h-5 text-accent" />
                  <h3 className="text-lg font-medium text-text">Leaderboard</h3>
                </div>

                <div className="space-y-3">
                  {activeActivity.leaderboard.map((participant, index) => (
                    <div
                      key={participant.name}
                      className={`flex items-center space-x-3 p-3 rounded-lg ${
                        index === 0 ? 'bg-accent bg-opacity-10 border border-accent border-opacity-30' :
                        index === 1 ? 'bg-warning bg-opacity-10' :
                        index === 2 ? 'bg-primary bg-opacity-10' :
                        'bg-surfaceElevated'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <span className={`text-sm font-bold ${
                          index === 0 ? 'text-accent' :
                          index === 1 ? 'text-warning' :
                          index === 2 ? 'text-primary' :
                          'text-textMuted'
                        }`}>
                          #{index + 1}
                        </span>
                        {index < 3 && (
                          <Trophy className={`w-4 h-4 ${
                            index === 0 ? 'text-accent' :
                            index === 1 ? 'text-warning' :
                            'text-primary'
                          }`} />
                        )}
                      </div>
                      
                      <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                        <span className="text-sm font-medium text-white">{participant.avatar}</span>
                      </div>
                      
                      <div className="flex-1">
                        <p className="text-sm font-medium text-text">{participant.name}</p>
                        <p className="text-xs text-textMuted">{participant.score} items</p>
                      </div>
                      
                      {participant.completed && (
                        <CheckCircle className="w-4 h-4 text-success" />
                      )}
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-border">
                  <button
                    onClick={() => setShowParticipation(!showParticipation)}
                    className="w-full text-accent hover:text-opacity-80 text-sm font-medium transition-colors duration-200"
                  >
                    {showParticipation ? 'Hide' : 'View'} All Participants
                  </button>
                </div>
              </div>
            </DashboardCard>
          </div>
        </div>
      )}

      {/* Upcoming Activities */}
      {activeTab === 'upcoming' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingActivities.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} variant="upcoming" />
          ))}
        </div>
      )}

      {/* Completed Activities */}
      {activeTab === 'completed' && (
        <div className="text-center py-12">
          <Trophy className="w-12 h-12 text-textMuted mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text mb-2">Completed Activities</h3>
          <p className="text-textMuted">Your team has completed 7 bonding activities this quarter!</p>
          <button className="mt-4 px-4 py-2 bg-accent text-white rounded-lg hover:bg-opacity-90 transition-colors">
            View Activity History
          </button>
        </div>
      )}
    </div>
  );
}