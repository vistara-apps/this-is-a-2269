import React, { useState } from 'react';
import { DashboardCard } from './DashboardCard';
import { VendorCard } from './VendorCard';
import { Search, Filter, Star, Calendar, MapPin, Spa, Brain, Heart, Zap } from 'lucide-react';

const categories = [
  { id: 'all', name: 'All', icon: Spa, count: 24 },
  { id: 'meditation', name: 'Meditation', icon: Brain, count: 8 },
  { id: 'yoga', name: 'Yoga', icon: Heart, count: 6 },
  { id: 'fitness', name: 'Fitness', icon: Zap, count: 5 },
  { id: 'nutrition', name: 'Nutrition', icon: Spa, count: 5 }
];

const vendors = [
  {
    id: 1,
    name: 'Maya Patel',
    category: 'meditation',
    specialties: ['Mindfulness', 'Stress Relief', 'Focus Training'],
    bio: 'Certified meditation instructor with 8+ years of experience helping tech professionals manage stress and improve focus.',
    hourlyRate: 75,
    rating: 4.9,
    totalSessions: 156,
    availability: ['Mon 9-5', 'Wed 1-6', 'Fri 10-4'],
    image: '/api/placeholder/64/64',
    nextAvailable: 'Today 2:00 PM'
  },
  {
    id: 2,
    name: 'Dr. Sarah Kim',
    category: 'nutrition',
    specialties: ['Corporate Wellness', 'Meal Planning', 'Energy Optimization'],
    bio: 'Registered dietitian specializing in nutrition for busy professionals and remote workers.',
    hourlyRate: 95,
    rating: 4.8,
    totalSessions: 89,
    availability: ['Tue 10-6', 'Thu 9-3', 'Sat 9-12'],
    image: '/api/placeholder/64/64',
    nextAvailable: 'Tomorrow 10:00 AM'
  },
  {
    id: 3,
    name: 'Jake Rodriguez',
    category: 'fitness',
    specialties: ['HIIT', 'Functional Movement', 'Desk Ergonomics'],
    bio: 'Personal trainer focused on helping remote workers stay active and combat the effects of prolonged sitting.',
    hourlyRate: 65,
    rating: 4.7,
    totalSessions: 203,
    availability: ['Mon 6-9', 'Wed 6-9', 'Fri 6-9'],
    image: '/api/placeholder/64/64',
    nextAvailable: 'Wed 6:00 PM'
  },
  {
    id: 4,
    name: 'Lisa Chen',
    category: 'yoga',
    specialties: ['Hatha Yoga', 'Flexibility', 'Stress Management'],
    bio: 'Yoga instructor with expertise in creating office-friendly routines for better posture and mental clarity.',
    hourlyRate: 70,
    rating: 4.9,
    totalSessions: 134,
    availability: ['Daily 7-9 AM', 'Mon/Wed/Fri 5-7 PM'],
    image: '/api/placeholder/64/64',
    nextAvailable: 'Tomorrow 7:00 AM'
  }
];

export function WellnessMarketplace() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVendor, setSelectedVendor] = useState<typeof vendors[0] | null>(null);

  const filteredVendors = vendors.filter(vendor => {
    const matchesCategory = selectedCategory === 'all' || vendor.category === selectedCategory;
    const matchesSearch = vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         vendor.specialties.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  if (selectedVendor) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setSelectedVendor(null)}
            className="flex items-center space-x-2 text-primary hover:text-primaryHover transition-colors duration-200"
          >
            <span>← Back to Marketplace</span>
          </button>
        </div>

        <VendorCard vendor={selectedVendor} variant="detail" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-text">Wellness Marketplace</h1>
          <p className="text-textMuted mt-1">Book vetted wellness professionals in 2 clicks</p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-surfaceElevated text-text rounded-lg hover:bg-opacity-80 transition-colors">
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </button>
          <button className="px-4 py-2 bg-wellness text-white rounded-lg hover:bg-opacity-90 transition-colors">
            View My Bookings
          </button>
        </div>
      </div>

      {/* Search and Categories */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-textMuted" />
          <input
            type="text"
            placeholder="Search by name or specialty..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-surface border border-border rounded-lg text-text placeholder-textMuted focus:border-wellness focus:outline-none transition-colors duration-200"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-all duration-200 ${
                  isActive
                    ? 'border-wellness bg-wellness bg-opacity-20 text-wellness'
                    : 'border-border text-textMuted hover:border-wellness hover:text-wellness'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{category.name}</span>
                <span className="text-xs px-1.5 py-0.5 bg-surfaceElevated rounded">
                  {category.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Vendors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVendors.map((vendor) => (
          <VendorCard
            key={vendor.id}
            vendor={vendor}
            variant="grid"
            onClick={() => setSelectedVendor(vendor)}
          />
        ))}
      </div>

      {filteredVendors.length === 0 && (
        <div className="text-center py-12">
          <Spa className="w-12 h-12 text-textMuted mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text mb-2">No vendors found</h3>
          <p className="text-textMuted">Try adjusting your search or category filters</p>
        </div>
      )}

      {/* Stats */}
      <DashboardCard>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-2xl font-semibold text-text">24</p>
            <p className="text-textMuted text-sm">Vetted Professionals</p>
          </div>
          <div>
            <p className="text-2xl font-semibold text-text">4.8</p>
            <p className="text-textMuted text-sm">Average Rating</p>
          </div>
          <div>
            <p className="text-2xl font-semibold text-text">156</p>
            <p className="text-textMuted text-sm">Sessions This Month</p>
          </div>
          <div>
            <p className="text-2xl font-semibold text-text">2-click</p>
            <p className="text-textMuted text-sm">Booking Process</p>
          </div>
        </div>
      </DashboardCard>
    </div>
  );
}