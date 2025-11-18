import type { ImagePlaceholder } from '@/lib/placeholder-images';

export type User = {
  id: string;
  name: string;
  email: string;
  avatar: ImagePlaceholder;
  interests: string[];
  skills: string[];
  bio: string;
};

export type Resource = {
  id: string;
  title: string;
  description: string;
  type: 'document' | 'link' | 'video' | 'code';
  url: string;
  authorId: string;
  createdAt: string;
  thumbnail: ImagePlaceholder;
};

export type Event = {
  id: string;
  title: string;
  description:string;
  date: string;
  time: string;
  location: string;
  organizerId: string;
  rsvps: string[];
  image: ImagePlaceholder;
};

export type Announcement = {
  id: string;
  title: string;
  content: string;
  authorId: string;
  createdAt: string;
};
