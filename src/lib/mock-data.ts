import type { User, Resource, Event, Announcement } from '@/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const findImage = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    throw new Error(`Image with id "${id}" not found.`);
  }
  return image;
};

export const users: User[] = [
  {
    id: 'user-1',
    name: 'Alex Johnson',
    email: 'alex.j@example.com',
    avatar: findImage('user-avatar-1'),
    interests: ['Web Development', 'Photography', 'Hiking'],
    skills: ['React', 'Node.js', 'Photo Editing'],
    bio: 'Full-stack developer with a passion for creating beautiful and functional web applications. In my free time, I love exploring the great outdoors.',
  },
  {
    id: 'user-2',
    name: 'Samantha Lee',
    email: 'samantha.l@example.com',
    avatar: findImage('user-avatar-2'),
    interests: ['Graphic Design', 'Community Organizing', 'Gardening'],
    skills: ['Illustrator', 'Event Planning', 'Public Speaking'],
    bio: 'Designer and community advocate focused on using creativity for social good. I believe in the power of connection and collaboration.',
  },
  {
    id: 'user-3',
    name: 'David Chen',
    email: 'david.c@example.com',
    avatar: findImage('user-avatar-3'),
    interests: ['Data Science', 'Machine Learning', 'Cooking'],
    skills: ['Python', 'TensorFlow', 'SQL'],
    bio: 'Data scientist who enjoys finding patterns in data and in the kitchen. Always learning new things and happy to share knowledge.',
  },
  {
    id: 'user-4',
    name: 'Maria Garcia',
    email: 'maria.g@example.com',
    avatar: findImage('user-avatar-4'),
    interests: ['Education', 'Writing', 'Local History'],
    skills: ['Content Creation', 'Teaching', 'Research'],
    bio: 'Educator and writer dedicated to making learning accessible and engaging for everyone. Fascinated by the stories of our community.',
  },
  {
    id: 'user-5',
    name: 'James Brown',
    email: 'james.b@example.com',
    avatar: findImage('user-avatar-5'),
    interests: ['Music Production', 'Startups', 'Cycling'],
    skills: ['Ableton Live', 'Business Strategy', 'Marketing'],
    bio: 'Entrepreneur and music lover. Building cool things and creating cool sounds. Let\'s connect and build the future.',
  },
];

export const currentUser = users[0];

export const resources: Resource[] = [
  {
    id: 'res-1',
    title: 'Intro to React Hooks',
    description: 'A comprehensive guide to understanding and using React Hooks for state management.',
    type: 'document',
    url: '#',
    authorId: 'user-1',
    createdAt: '2024-07-20T10:00:00Z',
    thumbnail: findImage('resource-thumbnail-1'),
  },
  {
    id: 'res-2',
    title: 'Community Gardening Best Practices',
    description: 'A video tutorial on starting and maintaining a thriving community garden.',
    type: 'video',
    url: '#',
    authorId: 'user-2',
    createdAt: '2024-07-19T14:30:00Z',
    thumbnail: findImage('resource-thumbnail-2'),
  },
  {
    id: 'res-3',
    title: 'Python for Data Analysis Library',
    description: 'A link to the official Pandas documentation, an essential tool for data scientists.',
    type: 'link',
    url: '#',
    authorId: 'user-3',
    createdAt: '2024-07-18T18:00:00Z',
    thumbnail: findImage('resource-thumbnail-4'),
  },
  {
    id: 'res-4',
    title: 'Effective Grant Writing Guide',
    description: 'Tips and templates for writing successful grant proposals for community projects.',
    type: 'document',
    url: '#',
    authorId: 'user-4',
    createdAt: '2024-07-17T09:00:00Z',
    thumbnail: findImage('resource-thumbnail-1'),
  },
];

export const events: Event[] = [
  {
    id: 'evt-1',
    title: 'Weekend Coding Workshop',
    description: 'Join us for a weekend of coding, learning, and collaboration. All skill levels welcome.',
    date: '2024-08-10',
    time: '10:00 AM',
    location: 'Community Center, Room 3',
    organizerId: 'user-1',
    rsvps: ['user-2', 'user-3'],
    image: findImage('event-image-1'),
  },
  {
    id: 'evt-2',
    title: 'Neighborhood Cleanup Day',
    description: 'Let\'s get together to make our neighborhood a cleaner, greener place for everyone.',
    date: '2024-08-17',
    time: '09:00 AM',
    location: 'Greenwood Park Entrance',
    organizerId: 'user-2',
    rsvps: ['user-1', 'user-4', 'user-5'],
    image: findImage('event-image-2'),
  },
  {
    id: 'evt-3',
    title: 'Tech Talk: The Future of AI',
    description: 'A talk by David Chen on the latest trends and future possibilities in Artificial Intelligence.',
    date: '2024-08-22',
    time: '07:00 PM',
    location: 'Online via Zoom',
    organizerId: 'user-3',
    rsvps: ['user-1', 'user-2', 'user-4', 'user-5'],
    image: findImage('event-image-3'),
  },
  {
    id: 'evt-4',
    title: 'Local Market & Fair',
    description: 'Support local artisans and businesses at our annual community market.',
    date: '2024-09-01',
    time: '11:00 AM',
    location: 'Town Square',
    organizerId: 'user-4',
    rsvps: [],
    image: findImage('event-image-4'),
  },
];

export const announcements: Announcement[] = [
  {
    id: 'ann-1',
    title: 'New Community Hub Launch!',
    content: 'Welcome to our new CommunityConnect platform! We are excited to provide this space for all members to connect and collaborate. Please take a moment to set up your profile and explore the different sections. Your feedback is welcome!',
    authorId: 'user-2',
    createdAt: '2024-07-21T09:00:00Z',
  },
  {
    id: 'ann-2',
    title: 'Call for Volunteers: Annual Fundraiser',
    content: 'We are looking for volunteers to help with our annual fundraiser next month. If you are interested in helping with planning, logistics, or on the day of the event, please contact Maria Garcia.',
    authorId: 'user-4',
    createdAt: '2024-07-20T11:00:00Z',
  },
  {
    id: 'ann-3',
    title: 'Community Center Summer Hours',
    content: 'Please note that the community center will have new operating hours for the summer, effective August 1st. The center will be open from 8:00 AM to 8:00 PM on weekdays and 10:00 AM to 6:00 PM on weekends.',
    authorId: 'user-2',
    createdAt: '2024-07-19T16:00:00Z',
  },
];
