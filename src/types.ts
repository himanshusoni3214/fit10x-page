/**
 * Types and interfaces for the Fit10X Premium SaaS Application
 */

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  category: 'Investor' | 'Restaurant' | 'Dietitian' | 'Corporate HR';
  avatarColor: string;
}

export interface InvestorCard {
  id: string;
  title: string;
  metric: string;
  description: string;
  subPoints: string[];
  iconName: string;
}

export interface MarketplaceItem {
  id: string;
  name: string;
  category: 'Restaurants' | 'Meal Prep' | 'Groceries' | 'Protein' | 'Healthy Snacks' | 'Supplements' | 'Fresh Produce';
  rating: number;
  tags: string[];
  description: string;
  image: string;
  logoText: string;
  calories?: string;
  protein?: string;
}

export interface RoadmapItem {
  year: string;
  phase: string;
  title: string;
  description: string;
  items: string[];
  status: 'completed' | 'active' | 'upcoming';
}

export interface TechNode {
  id: string;
  name: string;
  description: string;
  status: string;
  connections: string[];
}
