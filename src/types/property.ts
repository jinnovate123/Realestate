export interface Property {
  id: string;
  name: string;
  location: string;
  price: string;
  image: string;
  images: string[];
  beds: number;
  baths: number;
  sqft: number;
  tag?: string;
  description: string;
  highlights: string[];
  architect: string;
  year: string;
}
