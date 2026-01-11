import { Event } from '@/types/event';

export const events: Event[] = [
  {
    id: '1',
    title: 'Bridging Business and Technology',
    description: 'Join us as we explore how Project Delivery Managers transform business needs into impactful technology solutions. This session will provide insights into bridging the gap between business goals and technical execution.',
    shortDescription: 'Transforming business needs into impactful tech solutions',
    guest: {
      name: 'Abigiya Fikremariam',
      role: 'Project Delivery Manager',
      bio: 'Abigiya Fikremariam is a Project Delivery Manager with strong experience in bridging business goals and technical execution. She works closely with clients, stakeholders, and technical teams to plan projects, manage risks, define product specifications, and ensure successful delivery of tech products from idea to execution.',
      avatar: '👩‍💼'
    },
    date: new Date('2026-01-13'),
    time: '9:00 PM',
    localTime: 'ማታ 3:00',
    platform: 'telegram',
    platformLink: 'https://t.me/eventinaddis?livestream',
    tags: ['#AyreseTechShow', '#TechCareers', '#TechLeadership', '#ProjectDelivery', '#BusinessAndTechnology'],
    isUpcoming: true,
    isFeatured: true,
    category: 'Tech Talk',
    createdAt: new Date('2025-12-01')
  },
  {
    id: '2',
    title: 'AI in Ethiopian Agriculture',
    description: 'Exploring how artificial intelligence is transforming agriculture in Ethiopia.',
    shortDescription: 'AI applications in modern farming',
    guest: {
      name: 'Dr. Samuel Kebede',
      role: 'AI Research Scientist',
      bio: 'PhD in Artificial Intelligence with focus on agricultural applications.',
      avatar: '👨‍🔬'
    },
    date: new Date('2026-01-20'),
    time: '10:00 AM',
    platform: 'youtube',
    platformLink: 'https://youtube.com/live/ai-agriculture',
    tags: ['#AI', '#Agriculture', '#EthiopiaTech'],
    isUpcoming: true,
    isFeatured: true,
    category: 'AI & ML',
    createdAt: new Date('2025-12-05')
  },
  {
    id: '3',
    title: 'Fintech Revolution in Africa',
    description: 'How fintech is changing banking and payments across Africa.',
    shortDescription: 'The future of financial technology in Africa',
    guest: {
      name: 'Amina Mohammed',
      role: 'Fintech CEO',
      bio: 'Founder of a leading African fintech startup.',
      avatar: '👩‍💼'
    },
    date: new Date('2026-01-15'),
    time: '2:00 PM',
    platform: 'zoom',
    platformLink: 'https://zoom.us/j/fintech-africa',
    tags: ['#Fintech', '#Africa', '#Banking'],
    isUpcoming: true,
    isFeatured: false,
    category: 'Finance',
    createdAt: new Date('2025-11-30')
  },
  {
    id: '4',
    title: 'Cybersecurity Basics',
    description: 'Essential cybersecurity practices for businesses.',
    shortDescription: 'Protecting your digital assets',
    guest: {
      name: 'Michael Tsegaye',
      role: 'Security Engineer',
      bio: '10+ years in cybersecurity across multiple industries.',
      avatar: '👨‍💻'
    },
    date: new Date('2025-12-28'),
    time: '11:00 AM',
    platform: 'teams',
    platformLink: 'https://teams.microsoft.com/cybersecurity',
    tags: ['#Cybersecurity', '#Safety', '#Tech'],
    isUpcoming: false,
    isFeatured: false,
    category: 'Security',
    createdAt: new Date('2025-11-15')
  }
];

// Helper functions
export const getFeaturedEvents = () => events.filter(event => event.isFeatured);
export const getUpcomingEvents = () => events.filter(event => event.isUpcoming);
export const getPastEvents = () => events.filter(event => !event.isUpcoming);
export const getEventById = (id: string) => events.find(event => event.id === id);