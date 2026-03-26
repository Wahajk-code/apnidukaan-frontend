import type { Store } from "@/domain/store/types";
import { media } from "@/mocks/data/media";

export const stores: Store[] = [
  {
    id: "store-1",
    slug: "studio-sadaf",
    name: "Studio Sadaf",
    ownerName: "Sadaf Khan",
    category: "Stationery",
    description: "Thoughtful stationery and giftables for exam weeks, journaling, and dorm desks.",
    rating: 4.8,
    reviewCount: 142,
    coverImage: media.stores.studioSadaf,
    avatar: "SS",
    followers: 1280,
    isProfessional: true,
    status: "open",
    theme: {
      template: "editorial",
      primaryColor: "#4546d7",
      header: "Curated study essentials",
      tagline: "Soft minimalism meets productive chaos."
    }
  },
  {
    id: "store-2",
    slug: "hostel-bites",
    name: "Hostel Bites",
    ownerName: "Areeba Noor",
    category: "Snacks",
    description: "Fresh snacks, comfort food, and surprise combos delivered across campus hostels.",
    rating: 4.7,
    reviewCount: 98,
    coverImage: media.stores.hostelBites,
    avatar: "HB",
    followers: 860,
    isProfessional: false,
    status: "busy",
    theme: {
      template: "gallery",
      primaryColor: "#9f3164",
      header: "Comfort food for late nights",
      tagline: "Delivery runs that understand deadlines."
    }
  },
  {
    id: "store-3",
    slug: "pixel-cart",
    name: "Pixel Cart",
    ownerName: "Rafay Ali",
    category: "Electronics",
    description: "Audio accessories, chargers, and desk gadgets selected for compact student setups.",
    rating: 4.5,
    reviewCount: 74,
    coverImage: media.stores.pixelCart,
    avatar: "PC",
    followers: 620,
    isProfessional: true,
    status: "open",
    theme: {
      template: "spotlight",
      primaryColor: "#006384",
      header: "Sharper tools for calmer study sessions",
      tagline: "Compact tech that earns its place on your desk."
    }
  }
];
