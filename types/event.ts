export type EventPlatform = 'telegram' | 'youtube' | 'zoom' | 'in-person' | 'teams';

export interface Event {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  guest: {
    name: string;
    role: string;
    bio: string;
    avatar?: string;
  };
  date: Date;
  time: string;
  localTime?: string;
  platform: EventPlatform;
  platformLink: string;
  tags: string[];
  isUpcoming: boolean;
  isFeatured: boolean;
  category: string;
  createdAt: Date;
}

export interface EventFilters {
  category?: string;
  platform?: EventPlatform;
  isUpcoming?: boolean;
  search?: string;
}