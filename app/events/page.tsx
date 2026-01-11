'use client';

import { useState, useEffect } from 'react';
import EventCard from '@/components/EventCard';
import { events } from '@/lib/data';
import { Event, EventPlatform } from '@/types/event';
import { Search, Filter, Calendar, Video, Users } from 'lucide-react';

export default function EventsPage() {
  const [filteredEvents, setFilteredEvents] = useState<Event[]>(events);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPlatform, setSelectedPlatform] = useState<EventPlatform | 'all'>('all');
  const [timeFilter, setTimeFilter] = useState<'all' | 'upcoming' | 'past'>('all');

  const categories = Array.from(new Set(events.map(event => event.category)));
  const platforms: EventPlatform[] = ['telegram', 'youtube', 'zoom', 'teams', 'in-person'];

  useEffect(() => {
    let result = events;

    // Search filter
    if (searchTerm) {
      result = result.filter(event =>
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.guest.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter(event => event.category === selectedCategory);
    }

    // Platform filter
    if (selectedPlatform !== 'all') {
      result = result.filter(event => event.platform === selectedPlatform);
    }

    // Time filter
    if (timeFilter === 'upcoming') {
      result = result.filter(event => event.isUpcoming);
    } else if (timeFilter === 'past') {
      result = result.filter(event => !event.isUpcoming);
    }

    setFilteredEvents(result);
  }, [searchTerm, selectedCategory, selectedPlatform, timeFilter]);

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">All Events</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Browse through our collection of tech talks, webinars, and workshops.
            Filter by category, platform, or date.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Categories</option>
                {categories.map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Platform Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Platform
              </label>
              <select
                value={selectedPlatform}
                onChange={(e) => setSelectedPlatform(e.target.value as EventPlatform | 'all')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Platforms</option>
                {platforms.map((platform) => (
                  <option key={platform} value={platform}>
                    {platform.charAt(0).toUpperCase() + platform.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Time Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Time
              </label>
              <select
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value as 'all' | 'upcoming' | 'past')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Events</option>
                <option value="upcoming">Upcoming</option>
                <option value="past">Past Events</option>
              </select>
            </div>
          </div>

          {/* Filter Stats */}
          <div className="flex flex-wrap gap-4 mt-6">
            <div className="flex items-center px-3 py-2 bg-blue-100 text-blue-700 rounded-lg">
              <Filter className="w-4 h-4 mr-2" />
              <span className="text-sm font-medium">
                {filteredEvents.length} events found
              </span>
            </div>
            {selectedCategory !== 'all' && (
              <div className="flex items-center px-3 py-2 bg-green-100 text-green-700 rounded-lg">
                <span className="text-sm font-medium">{selectedCategory}</span>
              </div>
            )}
            {timeFilter !== 'all' && (
              <div className="flex items-center px-3 py-2 bg-purple-100 text-purple-700 rounded-lg">
                <Calendar className="w-4 h-4 mr-2" />
                <span className="text-sm font-medium">{timeFilter}</span>
              </div>
            )}
          </div>
        </div>

        {/* Events Grid */}
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No events found</h3>
            <p className="text-gray-600">Try adjusting your filters or search terms</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setSelectedPlatform('all');
                setTimeFilter('all');
              }}
              className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}