export type CaseStatus = 'action-needed' | 'in-progress' | 'completed' | 'submitted';

export interface CaseDocument {
  id: string;
  name: string;
  url?: string;
  dateAdded: string;
  size?: string;
}

export interface CaseTimelineEvent {
  id: string;
  date: string;
  title: string;
  desc: string;
  completed?: boolean;
}

export interface Case {
  id: string;
  subject: string;
  status: CaseStatus;
  lastUpdate: string;
  address: string;
  description: string;
  documents: CaseDocument[];
  timeline: CaseTimelineEvent[];
}

export interface Message {
  id: string;
  sender: 'user' | 'attorney' | 'assistant';
  text: string;
  timestamp: string;
}

export interface LegalAidResource {
  id: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  distance: number;
  rating?: number;
  verified: boolean;
  image?: string;
  hours?: string;
  phone?: string;
  email?: string;
  languages: string[];
  coordinates: { x: number; y: number }; // Relative percentage coordinates for interactive SVG Map
}

export interface LegalGuide {
  id: string;
  title: string;
  category: string;
  description: string;
  readTime: string;
  content: string;
  image: string;
  badge: string;
}
