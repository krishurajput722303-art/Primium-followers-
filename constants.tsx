
import { ServiceItem } from './types';

// Special One-Time Coin Offers
const specialOffers: ServiceItem[] = [
  {
    id: 'ig-special-coin-500',
    name: 'IG Followers',
    quantity: 500,
    price: 5000,
    type: 'Followers',
    description: 'EXCLUSIVE OFFER: High quality followers delivered instantly.',
    isSpecial: true
  },
  {
    id: 'yt-special-coin-500',
    name: 'YT Subscribers',
    quantity: 500,
    price: 5000,
    type: 'Followers',
    description: 'EXCLUSIVE OFFER: Premium subscribers for your channel.',
    isSpecial: true
  },
  {
    id: 'fb-special-coin-500',
    name: 'FB Followers',
    quantity: 500,
    price: 5000,
    type: 'Followers',
    description: 'EXCLUSIVE OFFER: Boost your page authority with page followers.',
    isSpecial: true
  },
  {
    id: 'tg-special-coin-500',
    name: 'TG Subscribers',
    quantity: 500,
    price: 5000,
    type: 'Followers',
    description: 'EXCLUSIVE OFFER: Real Telegram members delivered via node.',
    isSpecial: true
  }
];

// Instagram Generators
const igFollowers: ServiceItem[] = Array.from({ length: 50 }, (_, i) => ({
  id: `ig-f-${(i + 1) * 1000}`,
  name: `IG Real Followers`,
  quantity: (i + 1) * 1000,
  price: (i + 1) * 99,
  type: 'Followers',
  description: 'High retention real active followers. Instant start and fast delivery.'
}));

const igLikes: ServiceItem[] = Array.from({ length: 50 }, (_, i) => ({
  id: `ig-l-${(i + 1) * 1000}`,
  name: `IG Premium Likes`,
  quantity: (i + 1) * 1000,
  price: (i + 1) * 90,
  type: 'Likes',
  description: 'Real active likes from global profiles. Fast delivery, no login required.'
}));

const igViews: ServiceItem[] = Array.from({ length: 50 }, (_, i) => ({
  id: `ig-v-${(i + 1) * 1000}`,
  name: `IG Viral Views`,
  quantity: (i + 1) * 1000,
  price: (i + 1) * 99,
  type: 'Views',
  description: 'Boost your reels and videos instantly. High quality global views.'
}));

const igComments: ServiceItem[] = Array.from({ length: 50 }, (_, i) => ({
  id: `ig-c-${(i + 1) * 1000}`,
  name: `IG Custom Comments`,
  quantity: (i + 1) * 1000,
  price: (i + 1) * 99,
  type: 'Comments',
  description: 'Custom relevant comments from aged profiles. Improves engagement rate.'
}));

// YouTube Generators
const ytSubscribers: ServiceItem[] = Array.from({ length: 50 }, (_, i) => ({
  id: `yt-f-${(i + 1) * 1000}`,
  name: `YT Premium Subscribers`,
  quantity: (i + 1) * 1000,
  price: (i + 1) * 199,
  type: 'Followers',
  description: 'Non-drop premium subscribers from global accounts. Safe and secure.'
}));

const ytLikes: ServiceItem[] = Array.from({ length: 50 }, (_, i) => ({
  id: `yt-l-${(i + 1) * 1000}`,
  name: `YT Video Likes`,
  quantity: (i + 1) * 1000,
  price: (i + 1) * 199,
  type: 'Likes',
  description: 'Boost your video ranking with high-quality global likes.'
}));

const ytViews: ServiceItem[] = Array.from({ length: 50 }, (_, i) => ({
  id: `yt-v-${(i + 1) * 1000}`,
  name: `YT High Retention Views`,
  quantity: (i + 1) * 1000,
  price: (i + 1) * 199,
  type: 'Views',
  description: 'Watch time based views to boost your video in algorithm.'
}));

const ytComments: ServiceItem[] = Array.from({ length: 50 }, (_, i) => ({
  id: `yt-c-${(i + 1) * 1000}`,
  name: `YT Custom Comments`,
  quantity: (i + 1) * 1000,
  price: (i + 1) * 199,
  type: 'Comments',
  description: 'Contextual comments from real users to increase engagement.'
}));

// Facebook Generators
const fbFollowers: ServiceItem[] = Array.from({ length: 50 }, (_, i) => ({
  id: `fb-f-${(i + 1) * 1000}`,
  name: `FB Page Followers`,
  quantity: (i + 1) * 1000,
  price: (i + 1) * 180,
  type: 'Followers',
  description: 'Increase your page authority and trust with real followers.'
}));

const fbLikes: ServiceItem[] = Array.from({ length: 50 }, (_, i) => ({
  id: `fb-l-${(i + 1) * 1000}`,
  name: `FB Post Likes`,
  quantity: (i + 1) * 1000,
  price: (i + 1) * 180,
  type: 'Likes',
  description: 'Boost your post visibility and social proof with high-quality likes.'
}));

const fbViews: ServiceItem[] = Array.from({ length: 50 }, (_, i) => ({
  id: `fb-v-${(i + 1) * 1000}`,
  name: `FB Video Views`,
  quantity: (i + 1) * 1000,
  price: (i + 1) * 180,
  type: 'Views',
  description: 'Instant views for your Facebook videos and reels.'
}));

const fbComments: ServiceItem[] = Array.from({ length: 50 }, (_, i) => ({
  id: `fb-c-${(i + 1) * 1000}`,
  name: `FB Custom Comments`,
  quantity: (i + 1) * 1000,
  price: (i + 1) * 180,
  type: 'Comments',
  description: 'Real-looking engagement from active Facebook profiles.'
}));

// Telegram Generators
const tgSubscribers: ServiceItem[] = Array.from({ length: 50 }, (_, i) => ({
  id: `tg-f-${(i + 1) * 1000}`,
  name: `TG Channel Subscribers`,
  quantity: (i + 1) * 1000,
  price: (i + 1) * 300,
  type: 'Followers',
  description: 'High quality channel members from real global users. Fast delivery.'
}));

export const SERVICES: ServiceItem[] = [
  ...specialOffers,
  ...igFollowers,
  ...igLikes,
  ...igViews,
  ...igComments,
  ...ytSubscribers,
  ...ytLikes,
  ...ytViews,
  ...ytComments,
  ...fbFollowers,
  ...fbLikes,
  ...fbViews,
  ...fbComments,
  ...tgSubscribers
];
