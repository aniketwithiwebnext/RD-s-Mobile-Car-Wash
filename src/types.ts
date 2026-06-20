export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  benefits: string[];
  estimatedTime: string;
  priceEstimate: string;
  imageUrl: string;
  category: "wash" | "detail" | "protection" | "fleet";
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  carModel: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  beforeUrl: string;
  afterUrl: string;
  description: string;
}

export interface LeadSubmission {
  id: number;
  name: string;
  email: string;
  phone: string;
  carInfo: string;
  serviceInfo: string;
  message: string;
  date: string;
  status: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: Date;
}

export interface FAQItem {
  question: string;
  answer: string;
}
