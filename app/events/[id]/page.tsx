import { notFound } from 'next/navigation';
import { getEventById, events } from '@/lib/data';
import { Calendar, Clock, MapPin, Users, Share2, Bookmark } from 'lucide-react';
import { format } from 'date-fns';
import EventCard from '@/components/EventCard';

interface EventPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EventPage({ params }: EventPageProps) {
  // In Next.js 15, params is a Promise
  const { id } = await params;
  console.log('Event ID:', id); // Check in browser console
  
  const event = getEventById(id);
  console.log('Found event:', event); // Check in browser console
  
  if (!event) {
    notFound();
  }

  const relatedEvents = events
    .filter(e => e.id !== event.id && e.category === event.category)
    .slice(0, 3);

  const platformIcons = {
    telegram: '📱',
    youtube: '📺',
    zoom: '🎥',
    'in-person': '📍',
    teams: '💼'
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Event Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl text-white p-8 mb-8">
          <div className="flex flex-col lg:flex-row items-start justify-between">
            <div className="lg:w-2/3">
              <div className="flex items-center space-x-2 mb-4">
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
                  {event.category}
                </span>
                {event.isUpcoming && (
                  <span className="px-3 py-1 bg-red-500/20 rounded-full text-sm">
                    🔴 LIVE SOON
                  </span>
                )}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{event.title}</h1>
              <p className="text-xl text-white/90 mb-6">{event.shortDescription}</p>
              
              <div className="flex flex-wrap gap-6 mb-6">
                <div className="flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  <span className="font-medium">{format(event.date, 'EEEE, MMMM d, yyyy')}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  <span className="font-medium">{event.time}</span>
                  {event.localTime && (
                    <span className="ml-2 text-white/80">({event.localTime})</span>
                  )}
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 mr-2" />
                  <span className="font-medium capitalize">{event.platform} Live</span>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/3 mt-6 lg:mt-0 lg:pl-8">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">Join This Event</h3>
                <div className="text-6xl text-center mb-4">
                  {platformIcons[event.platform]}
                </div>
                <a
                  href={event.platformLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-white text-blue-600 font-bold py-3 rounded-lg text-center hover:bg-gray-100 transition-colors mb-3"
                >
                  Join Now
                </a>
                <div className="flex space-x-2">
                  <button className="flex-1 flex items-center justify-center bg-white/10 hover:bg-white/20 py-2 rounded-lg transition-colors">
                    <Bookmark className="w-4 h-4 mr-2" />
                    Save
                  </button>
                  <button className="flex-1 flex items-center justify-center bg-white/10 hover:bg-white/20 py-2 rounded-lg transition-colors">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Guest Info */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">About Our Guest</h2>
              <div className="flex items-start space-x-6">
                <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-4xl">
                  {event.guest.avatar || '👤'}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{event.guest.name}</h3>
                  <p className="text-blue-600 font-medium mb-4">{event.guest.role}</p>
                  <p className="text-gray-600 whitespace-pre-line">{event.guest.bio}</p>
                </div>
              </div>
            </div>

            {/* Event Description */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Event Details</h2>
              <div className="prose max-w-none">
                <p className="text-gray-700 mb-4">{event.description}</p>
                
                <h3 className="text-lg font-semibold text-gray-800 mt-6 mb-3">What You'll Learn:</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Bridging the gap between business goals and technical execution</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Effective stakeholder and team management strategies</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Risk management in tech product delivery</span>
                  </li>
                </ul>

                <h3 className="text-lg font-semibold text-gray-800 mt-6 mb-3">Who Should Attend:</h3>
                <div className="flex flex-wrap gap-2">
                  {['Project Managers', 'Tech Leads', 'Business Analysts', 'Startup Founders', 'Students'].map((role) => (
                    <span
                      key={role}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Tags */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {event.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors cursor-pointer"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Share */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Share This Event</h3>
              <div className="flex space-x-3">
                {['twitter', 'facebook', 'linkedin', 'telegram'].map((platform) => (
                  <button
                    key={platform}
                    className="flex-1 flex flex-col items-center justify-center p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <span className="text-2xl mb-1">
                      {platform === 'twitter' ? '🐦' :
                       platform === 'facebook' ? '📘' :
                       platform === 'linkedin' ? '💼' : '📱'}
                    </span>
                    <span className="text-xs font-medium capitalize">{platform}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Related Events */}
            {relatedEvents.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Related Events</h3>
                <div className="space-y-4">
                  {relatedEvents.map((relatedEvent) => (
                    <EventCard key={relatedEvent.id} event={relatedEvent} variant="compact" />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}