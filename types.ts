export interface ProductFeature {
  title: string;
  description: string;
}

export interface ProductSeries {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  imageUrl: string;
  alignment: 'left' | 'right';
  themeColor: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}