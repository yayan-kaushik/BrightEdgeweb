import { Type } from "@google/genai";

export interface Plan {
  id: string;
  name: string;
  price: string;
  features: string[];
  recommended?: boolean;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const AGENCY_NAME = "BrightEdge Web";
export const AGENCY_EMAIL = "y2371755@gmail.com";
export const AGENCY_PHONE = "+91 95180 45656";

export const PLANS: Plan[] = [
  {
    id: "basic",
    name: "Basic",
    price: "₹499",
    features: ["3 Pages", "Mobile Friendly", "Contact Form", "Standard Support"],
  },
  {
    id: "standard",
    name: "Standard",
    price: "₹1,000",
    features: ["5 Pages", "WhatsApp Integration", "Basic SEO", "Faster Delivery", "Email Support"],
    recommended: true,
  },
  {
    id: "premium",
    name: "Premium",
    price: "₹1,500",
    features: [
      "Custom Design",
      "Smooth Animations",
      "7+ Pages",
      "WhatsApp + Contact Form",
      "Premium UI",
      "Priority Support",
      "Advanced SEO",
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Elite Fitness Gym",
    category: "Gym Website",
    image: "https://picsum.photos/seed/gym/800/600",
  },
  {
    id: "2",
    title: "The Golden Fork",
    category: "Restaurant Website",
    image: "https://picsum.photos/seed/restaurant/800/600",
  },
  {
    id: "3",
    title: "St. Mary's Academy",
    category: "School Website",
    image: "https://picsum.photos/seed/school/800/600",
  },
  {
    id: "4",
    title: "Alex Rivera",
    category: "Personal Portfolio",
    image: "https://picsum.photos/seed/portfolio/800/600",
  },
];

export const BENEFITS: Benefit[] = [
  {
    id: "1",
    title: "More Customers",
    description: "Reach a wider audience and convert visitors into loyal customers.",
    icon: "Users",
  },
  {
    id: "2",
    title: "24/7 Online Presence",
    description: "Your business never sleeps. Stay accessible to clients at all times.",
    icon: "Clock",
  },
  {
    id: "3",
    title: "Professional Brand Image",
    description: "Build trust with a modern website that reflects your quality.",
    icon: "ShieldCheck",
  },
  {
    id: "4",
    title: "Mobile Friendly",
    description: "Perfectly optimized for smartphones, tablets, and desktops.",
    icon: "Smartphone",
  },
  {
    id: "5",
    title: "Increased Sales",
    description: "Streamline your sales process and grow your revenue effectively.",
    icon: "TrendingUp",
  },
];
