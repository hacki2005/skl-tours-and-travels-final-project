export type Category = "local" | "hill-station" | "temple" | "beach" | "custom";
export interface Picture { src: string; alt: string }
export interface Trip {
  id: string;
  title: string;
  summary: string;
  category: Category;
  duration: string; // "3 days / 2 nights"; "" until confirmed
  price: number; // INR per person; 0 shows "Ask for price"
  featured: boolean;
  itinerary: { day: number; title: string; description: string }[];
  inclusions: string[];
  exclusions: string[];
  images: Picture[];
  active: boolean; // false hides the trip
}
