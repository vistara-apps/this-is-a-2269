import React, { useState } from 'react';
import { DashboardCard } from './DashboardCard';
import { Heart, Users, TrendingUp, Send } from 'lucide-react';

const mockResponses = [
  { emoji: '😊', label: 'Great', count: 12, percentage: 60 },
  { emoji: '😐', label: 'Okay', count: 5, percentage: 25 },
  { emoji: '😰', label: 'Stressed', count: 3, percentage: 15 }
];

export function PulseWidget() {
  const [selectedMood, setSelectedMood] = useState<string>('');
  const [showSurvey, setShowSurvey] = useState(false);

  const handleMoodSelect = (mood: string) => {
    setSelectedMood(mood);
  };

  const handleSubmit = () => {
    if (selectedMood) {
      setShowSurvey(false);
      setSelectedMood('');
      // Show success message or update UI
    }
  };

  if (showSurvey) {
    return (
      <DashboardCard>
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Heart className="w-5 h-5 text-mental" />
            <h3 className="text-lg font-medium text-text">Weekly Pulse Check</h3>
          </div>
          
          <div className="space-y-3">
            <p className="text-textMuted">How are you feeling this week?</p>
            
            <div className="grid grid-cols-3 gap-3">
              {['😊', '😐', '😰'].map((emoji, index) => (
                <button
                  key={emoji}
                  onClick={() => handleMoodSelect(emoji)}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                    selectedMood === emoji
                      ? 'border-mental bg-mental bg-opacity-20'
                      : 'border-border hover:border-mental hover:bg-mental hover:bg-opacity-10'
                  }`}
                >
                  <div className="text-2xl mb-1">{emoji}</div>
                  <div className="text-xs text-textMuted">
                    {['Great', 'Okay', 'Stressed'][index]}
                  </div>
                </button>
              ))}
            </div>

            <button
              onClick={handleSubmit}
              disabled={!selectedMood}
              className="w-full flex items-center justify-center space-x-2 py-2 px-4 bg-mental text-white rounded-lg hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <Send className="w-4 h-4" />
              <span>Submit Response</span>
            </button>
          </div>
        </div>
      </DashboardCard>
    );
  }

  return (
    <DashboardCard>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Heart className="w-5 h-5 text-mental" />
            <h3 className="text-lg font-medium text-text">Mental Health Pulse</h3>
          </div>
          <div className="flex items-center space-x-1 text-textMuted text-sm">
            <Users className="w-4 h-4" />
            <span>20 responses</span>
          </div>
        </div>

        <div className="space-y-3">
          {mockResponses.map((response, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-lg">{response.emoji}</span>
                <span className="text-sm text-textMuted">{response.label}</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-16 h-2 bg-surfaceElevated rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-mental rounded-full"
                    style={{ width: `${response.percentage}%` }}
                  />
                </div>
                <span className="text-sm text-textMuted w-8">{response.count}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2">
          <button
            onClick={() => setShowSurvey(true)}
            className="w-full flex items-center justify-center space-x-2 py-2 px-4 bg-mental text-white rounded-lg hover:bg-opacity-90 transition-all duration-200"
          >
            <Heart className="w-4 h-4" />
            <span>Take Pulse Survey</span>
          </button>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <span className="text-xs text-textMuted">Next pulse: Friday 4:00 PM</span>
          <div className="flex items-center space-x-1 text-success text-xs">
            <TrendingUp className="w-3 h-3" />
            <span>+8% vs last week</span>
          </div>
        </div>
      </div>
    </DashboardCard>
  );
}