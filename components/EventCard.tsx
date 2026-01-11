'use client';

import { Event } from '@/types/event';
import { Calendar, Clock, MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';

interface EventCardProps {
  event: Event;
  variant?: 'default' | 'compact';
}

const platformIcons = {
  telegram: '📱',
  youtube: '📺',
  zoom: '🎥',
  'in-person': '📍',
  teams: '💼'
};

export default function EventCard({ event, variant = 'default' }: EventCardProps) {
  if (variant === 'compact') {
    return (
      <Link href={`/events/${event.id}`}>
        <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow cursor-pointer">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-semibold text-gray-800 line-clamp-1">{event.title}</h3>
              <p className="text-sm text-gray-600 mt-1 line-clamp-2">{event.shortDescription}</p>
            </div>
            <span className="text-2xl ml-2">{platformIcons[event.platform]}</span>
          </div>
          <div className="flex items-center text-sm text-gray-500 mt-3">
            <Calendar className="w-4 h-4 mr-1" />
            <span>{format(event.date, 'MMM d')}</span>
            <Clock className="w-4 h-4 ml-3 mr-1" />
            <span>{event.time}</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
      {/* Event Header */}
      <div className={`p-6 gradient-bg text-white ${event.isUpcoming ? 'bg-gradient-to-r from-blue-600 to-purple-600' : 'bg-gradient-to-r from-gray-600 to-gray-800'}`}>
        <div className="flex justify-between items-start">
          <div>
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
              {event.category}
            </span>
            <h3 className="text-xl font-bold mt-3 line-clamp-2">{event.title}</h3>
          </div>
          <div className="text-3xl">{platformIcons[event.platform]}</div>
        </div>
      </div>

      {/* Event Details */}
      <div className="p-6">
        <div className="flex items-center text-gray-600 mb-4">
          <div className="flex items-center mr-4">
            <Calendar className="w-5 h-5 mr-2" />
            <span className="font-medium">{format(event.date, 'EEE, MMM d, yyyy')}</span>
          </div>
          <div className="flex items-center">
            <Clock className="w-5 h-5 mr-2" />
            <span className="font-medium">{event.time}</span>
            {event.localTime && (
              <span className="ml-2 text-gray-500">({event.localTime})</span>
            )}
          </div>
        </div>

        <div className="flex items-center text-gray-600 mb-4">
          <MapPin className="w-5 h-5 mr-2" />
          <span className="capitalize">{event.platform} Live</span>
        </div>

        <p className="text-gray-600 mb-4 line-clamp-3">{event.description}</p>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-gray-800">{event.guest.name}</p>
            <p className="text-sm text-gray-600">{event.guest.role}</p>
          </div>
          
          <Link
            href={`/events/${event.id}`}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            View Details
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>

      {/* Tags */}
      <div className="px-6 pb-4">
        <div className="flex flex-wrap gap-2">
          {event.tags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}