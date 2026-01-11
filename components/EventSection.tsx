'use client';

import { Calendar, Clock, MapPin, ExternalLink, MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function EventSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date('2026-01-13T21:00:00');
    
    const calculateTimeLeft = () => {
      const difference = +targetDate - +new Date();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="text-center">
      <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
        <span className="text-xl font-bold text-white">{value.toString().padStart(2, '0')}</span>
      </div>
      <span className="text-xs text-white/80 mt-1">{label}</span>
    </div>
  );

  const hashtags = [
    '#AyreseTechShow',
    '#TechCareers',
    '#TechLeadership',
    '#ProjectDelivery',
    '#BusinessAndTechnology',
    '#ProductDelivery',
    '#TechTalks'
  ];

  return (
    <section id="event" className="py-16 bg-gradient-to-br from-[#1d3132] to-[#74ab96]">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Alert Badge */}
          <div className="flex items-center justify-center mb-8">
            <div className="px-4 py-2 bg-[#74ab96]/20 backdrop-blur-sm rounded-full">
              <span className="flex items-center text-white font-semibold">
                <span className="w-2 h-2 bg-[#74ab96] rounded-full mr-2 animate-pulse"></span>
                🚨 Upcoming Episode
              </span>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/20">
            {/* Event Banner Image */}
            <div className="relative h-64 md:h-80">
              {/* Use your actual image here */}
              <div className="relative w-full h-full">
                {/* Fallback in case image doesn't load */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#1d3132]/90 to-[#74ab96]/90 flex items-center justify-center">
                  <div className="text-center text-white p-8">
                    <div className="text-6xl mb-4">🚀</div>
                    <h1 className="text-4xl font-bold mb-4">Ayrese Tech Show</h1>
                    <p className="text-xl opacity-90">Special Episode</p>
                  </div>
                </div>
                
                {/* Your Event Image */}
                <Image
                  src="/images/events/ayrese-event.png"  // Update this path to match your image
                  alt="Ayrese Tech Show Event: Bridging Business & Technology with Abigiya Fikremariam"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                
                {/* Dark overlay for better text contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1d3132]/70 via-[#1d3132]/40 to-transparent" />
                
                {/* Text overlay on image */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                      Bridging Business & Technology
                    </h2>
                    <p className="text-white/90 text-lg">
                      With Abigiya Fikremariam
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 md:p-10">
              {/* Social Media Follow CTA */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center px-4 py-2 bg-white/20 rounded-full mb-4">
                  <MessageCircle className="w-4 h-4 mr-2 text-white" />
                  <span className="text-white font-medium">FOLLOW US</span>
                </div>
                <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-6">
                  <div className="text-white text-center">
                    <p className="text-xl font-bold mb-1">AYRESE TECH SHOW</p>
                    <p className="text-white/80">ON EVENT IN ADDIS</p>
                  </div>
                  <a 
                    href="https://t.me/EventinAddis" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
                  >
                    <span className="text-white font-medium">@EventinAddis</span>
                  </a>
                </div>
              </div>

              {/* Guest Card */}
              <div className="bg-white rounded-xl p-6 mb-8">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                  {/* Guest Info */}
                  <div className="flex-grow">
                    <div className="mb-4">
                      <h3 className="text-2xl font-bold text-[#1d3132] mb-2">Abigiya Fikremariam</h3>
                      <p className="text-[#74ab96] font-semibold text-lg">
                        Project Delivery Manager at Automate Tech Solution
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div className="bg-[#74ab96]/10 p-4 rounded-lg border border-[#74ab96]/20">
                        <div className="flex items-center mb-2">
                          <Calendar className="w-5 h-5 text-[#1d3132] mr-2" />
                          <span className="font-semibold text-[#1d3132]">Date</span>
                        </div>
                        <p className="text-[#1d3132]">Tuesday, January 13, 2026</p>
                      </div>
                      
                      <div className="bg-[#1d3132]/10 p-4 rounded-lg border border-[#1d3132]/20">
                        <div className="flex items-center mb-2">
                          <Clock className="w-5 h-5 text-[#1d3132] mr-2" />
                          <span className="font-semibold text-[#1d3132]">Time</span>
                        </div>
                        <p className="text-[#1d3132]">9:00 PM (ማታ 3:00)</p>
                      </div>
                    </div>
                    
                    <p className="text-[#1d3132]/80">
                      Abigiya Fikremariam is a Project Delivery Manager with strong experience in bridging business goals and technical execution. She works closely with clients, stakeholders, and technical teams to plan projects, manage risks, define product specifications, and ensure successful delivery of tech products from idea to execution.
                    </p>
                  </div>
                  
                  {/* Company Logo/Info */}
                  <div className="flex-shrink-0">
                    <div className="w-48 h-48 bg-gradient-to-br from-[#1d3132] to-[#74ab96] rounded-xl p-4 flex flex-col items-center justify-center">
                      <div className="text-4xl mb-4">⚡</div>
                      <h4 className="text-white font-bold text-xl mb-2">Automate Tech Solution</h4>
                      <p className="text-white/80 text-center text-sm">Innovating Business Solutions</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Event Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                  <div className="flex items-center mb-4">
                    <Calendar className="w-6 h-6 mr-3" />
                    <h4 className="font-bold text-lg">Date</h4>
                  </div>
                  <p className="text-2xl font-bold">Tuesday, Jan 13, 2026</p>
                  <p className="text-white/80 mt-2">Add to your calendar</p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                  <div className="flex items-center mb-4">
                    <Clock className="w-6 h-6 mr-3" />
                    <h4 className="font-bold text-lg">Time</h4>
                  </div>
                  <p className="text-2xl font-bold">9:00 PM</p>
                  <p className="text-white/80">ማታ 3:00 • Live on Telegram</p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                  <div className="flex items-center mb-4">
                    <MapPin className="w-6 h-6 mr-3" />
                    <h4 className="font-bold text-lg">Platform</h4>
                  </div>
                  <p className="text-2xl font-bold">Telegram Live</p>
                  <div className="mt-4">
                    <a 
                      href="https://t.me/eventinaddis?livestream"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm text-white/90 hover:text-white"
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Join the conversation
                    </a>
                  </div>
                </div>
              </div>

              {/* Countdown Timer */}
              <div className="bg-[#1d3132]/40 rounded-xl p-6 mb-8">
                <h3 className="text-xl font-bold text-white text-center mb-4">Live Event Starts In</h3>
                <div className="flex justify-center space-x-4">
                  <TimeUnit value={timeLeft.days} label="Days" />
                  <div className="text-white text-xl font-bold pt-2">:</div>
                  <TimeUnit value={timeLeft.hours} label="Hours" />
                  <div className="text-white text-xl font-bold pt-2">:</div>
                  <TimeUnit value={timeLeft.minutes} label="Minutes" />
                  <div className="text-white text-xl font-bold pt-2">:</div>
                  <TimeUnit value={timeLeft.seconds} label="Seconds" />
                </div>
              </div>

              {/* Join Button */}
              <div className="text-center mb-8">
                <a
                  href="https://t.me/eventinaddis?livestream"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#1d3132] to-[#74ab96] text-white font-bold rounded-full text-lg hover:scale-105 transition-transform duration-300 shadow-2xl"
                >
                  <MessageCircle className="w-6 h-6 mr-3" />
                  Join Telegram Live Session
                  <ExternalLink className="w-5 h-5 ml-3" />
                </a>
                <p className="text-white/80 mt-3">📲 Be part of the conversation!</p>
              </div>

              {/* Hashtags */}
              <div className="flex flex-wrap justify-center gap-2">
                {hashtags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-white/20 text-white rounded-full text-sm font-medium hover:bg-white/30 transition-colors cursor-pointer"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-10">
            <div className="inline-flex items-center space-x-2 bg-[#74ab96]/20 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="text-white font-bold">📅 Don't miss this insightful session, mark your calendar!</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}