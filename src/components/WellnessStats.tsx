import React from 'react';
import { DashboardCard } from './DashboardCard';
import { Spa, Calendar, Star, TrendingUp } from 'lucide-react';

const wellnessData = [
  {
    category: 'Meditation',
    sessions: 12,
    avgRating: 4.8,
    trend: '+15%'
  },
  {
    category: 'Yoga',
    sessions: 8,
    avgRating: 4.9,
    trend: '+8%'
  },
  {
    category: 'Nutrition',
    sessions: 5,
    avgRating: 4.6,
    trend: '+25%'
  }
];

export function WellnessStats() {
  return (
    <DashboardCard>
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Spa className="w-5 h-5 text-wellness" />
          <h3 className="text-lg font-medium text-text">Wellness Activity</h3>
        </div>

        <div className="space-y-3">
          {wellnessData.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-surfaceElevated">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-wellness bg-opacity-20 flex items-center justify-center">
                  <Spa className="w-5 h-5 text-wellness" />
                </div>
                <div>
                  <h4 className="font-medium text-text">{item.category}</h4>
                  <div className="flex items-center space-x-1 text-xs text-textMuted">
                    <Calendar className="w-3 h-3" />
                    <span>{item.sessions} sessions</span>
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className="flex items-center space-x-1 text-sm">
                  <Star className="w-4 h-4 text-warning fill-current" />
                  <span className="text-text font-medium">{item.avgRating}</span>
                </div>
                <div className="flex items-center space-x-1 text-xs text-success">
                  <TrendingUp className="w-3 h-3" />
                  <span>{item.trend}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2">
          <button className="w-full flex items-center justify-center space-x-2 py-2 px-4 bg-wellness text-white rounded-lg hover:bg-opacity-90 transition-all duration-200">
            <Spa className="w-4 h-4" />
            <span>Book Wellness Session</span>
          </button>
        </div>
      </div>
    </DashboardCard>
  );
}