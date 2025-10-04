import React, { useState } from 'react';
import { DashboardCard } from './DashboardCard';
import { Star, Clock, Calendar, MapPin, Check, ExternalLink } from 'lucide-react';

interface VendorCardProps {
  vendor: {
    id: number;
    name: string;
    category: string;
    specialties: string[];
    bio: string;
    hourlyRate: number;
    rating: number;
    totalSessions: number;
    availability: string[];
    nextAvailable: string;
  };
  variant?: 'grid' | 'detail';
  onClick?: () => void;
}

export function VendorCard({ vendor, variant = 'grid', onClick }: VendorCardProps) {
  const [showBooking, setShowBooking] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [isBooked, setIsBooked] = useState(false);

  const handleBooking = () => {
    if (selectedDate && selectedTime) {
      setIsBooked(true);
      // Here you would typically make an API call to book the session
      setTimeout(() => {
        setShowBooking(false);
        setIsBooked(false);
        setSelectedDate('');
        setSelectedTime('');
      }, 2000);
    }
  };

  if (variant === 'grid') {
    return (
      <DashboardCard className="cursor-pointer hover:shadow-elevated transition-all duration-200">
        <div onClick={onClick} className="space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full bg-wellness bg-opacity-20 flex items-center justify-center">
                <span className="text-lg font-medium text-wellness">
                  {vendor.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div>
                <h3 className="font-medium text-text">{vendor.name}</h3>
                <p className="text-textMuted text-sm capitalize">{vendor.category}</p>
              </div>
            </div>
            <div className="flex items-center space-x-1 text-warning">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-medium">{vendor.rating}</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap gap-1">
              {vendor.specialties.slice(0, 2).map((specialty, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-surfaceElevated text-textMuted text-xs rounded"
                >
                  {specialty}
                </span>
              ))}
              {vendor.specialties.length > 2 && (
                <span className="px-2 py-1 bg-surfaceElevated text-textMuted text-xs rounded">
                  +{vendor.specialties.length - 2} more
                </span>
              )}
            </div>
            <p className="text-textMuted text-sm line-clamp-2">{vendor.bio}</p>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-border">
            <div className="flex items-center space-x-1 text-textMuted text-sm">
              <Clock className="w-4 h-4" />
              <span>{vendor.nextAvailable}</span>
            </div>
            <div className="text-right">
              <p className="text-lg font-semibold text-text">${vendor.hourlyRate}</p>
              <p className="text-textMuted text-xs">per session</p>
            </div>
          </div>
        </div>
      </DashboardCard>
    );
  }

  if (showBooking) {
    return (
      <DashboardCard>
        <div className="space-y-6">
          {isBooked ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-success bg-opacity-20 flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-success" />
              </div>
              <h3 className="text-xl font-semibold text-text mb-2">Session Booked!</h3>
              <p className="text-textMuted">
                Your session with {vendor.name} is confirmed for {selectedDate} at {selectedTime}
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-text">Book Session with {vendor.name}</h3>
                <button
                  onClick={() => setShowBooking(false)}
                  className="text-textMuted hover:text-text transition-colors duration-200"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Select Date</label>
                  <select
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full p-3 bg-surfaceElevated border border-border rounded-lg text-text focus:border-wellness focus:outline-none"
                  >
                    <option value="">Choose a date</option>
                    <option value="2024-01-15">Today, Jan 15</option>
                    <option value="2024-01-16">Tomorrow, Jan 16</option>
                    <option value="2024-01-17">Wed, Jan 17</option>
                    <option value="2024-01-18">Thu, Jan 18</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-2">Select Time</label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full p-3 bg-surfaceElevated border border-border rounded-lg text-text focus:border-wellness focus:outline-none"
                  >
                    <option value="">Choose a time</option>
                    <option value="09:00">9:00 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="14:00">2:00 PM</option>
                    <option value="15:00">3:00 PM</option>
                  </select>
                </div>
              </div>

              <div className="bg-surfaceElevated rounded-lg p-4">
                <h4 className="font-medium text-text mb-2">Session Details</h4>
                <div className="space-y-1 text-sm text-textMuted">
                  <p>Duration: 60 minutes</p>
                  <p>Cost: ${vendor.hourlyRate}</p>
                  <p>Meeting: Zoom link will be provided</p>
                  <p>Billing: Charged to company account</p>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setShowBooking(false)}
                  className="flex-1 py-3 px-4 bg-surfaceElevated text-text rounded-lg hover:bg-opacity-80 transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  onClick={handleBooking}
                  disabled={!selectedDate || !selectedTime}
                  className="flex-1 py-3 px-4 bg-wellness text-white rounded-lg hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  Book Session
                </button>
              </div>
            </>
          )}
        </div>
      </DashboardCard>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Vendor Profile */}
      <div className="lg:col-span-2">
        <DashboardCard>
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="w-20 h-20 rounded-full bg-wellness bg-opacity-20 flex items-center justify-center">
                <span className="text-2xl font-medium text-wellness">
                  {vendor.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-semibold text-text">{vendor.name}</h1>
                    <p className="text-textMuted capitalize">{vendor.category} Specialist</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-1 text-warning mb-1">
                      <Star className="w-5 h-5 fill-current" />
                      <span className="font-medium">{vendor.rating}</span>
                      <span className="text-textMuted">({vendor.totalSessions} sessions)</span>
                    </div>
                    <p className="text-2xl font-semibold text-text">${vendor.hourlyRate}/session</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-medium text-text mb-2">About</h3>
              <p className="text-textMuted leading-relaxed">{vendor.bio}</p>
            </div>

            <div>
              <h3 className="font-medium text-text mb-2">Specialties</h3>
              <div className="flex flex-wrap gap-2">
                {vendor.specialties.map((specialty, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-wellness bg-opacity-20 text-wellness text-sm rounded-full"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-medium text-text mb-2">Availability</h3>
              <div className="space-y-1">
                {vendor.availability.map((time, index) => (
                  <div key={index} className="flex items-center space-x-2 text-textMuted text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </DashboardCard>
      </div>

      {/* Booking Panel */}
      <div>
        <DashboardCard>
          <div className="space-y-4">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 text-success text-sm mb-2">
                <Clock className="w-4 h-4" />
                <span>Next available: {vendor.nextAvailable}</span>
              </div>
              <button
                onClick={() => setShowBooking(true)}
                className="w-full py-3 px-4 bg-wellness text-white rounded-lg hover:bg-opacity-90 transition-colors duration-200 font-medium"
              >
                Book Session - ${vendor.hourlyRate}
              </button>
            </div>

            <div className="pt-4 border-t border-border space-y-3">
              <h4 className="font-medium text-text">What's included:</h4>
              <div className="space-y-2 text-sm text-textMuted">
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-success" />
                  <span>60-minute one-on-one session</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-success" />
                  <span>Zoom meeting link provided</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-success" />
                  <span>Follow-up resources & tips</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-success" />
                  <span>Company billing (no personal charge)</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <button className="flex items-center space-x-2 text-primary hover:text-primaryHover text-sm transition-colors duration-200">
                <ExternalLink className="w-4 h-4" />
                <span>View profile & reviews</span>
              </button>
            </div>
          </div>
        </DashboardCard>
      </div>
    </div>
  );
}