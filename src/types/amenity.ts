export interface Amenity {
  id: string;
  name: string;
  description: string;
  iconName: string; // Storing string name of the icon to avoid import serialization issues if needed, or LucideIcon component.
}
