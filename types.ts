export interface Property {
  id: number;
  title: string;
  price: string;
  location: string;
  type: 'Rent' | 'Sale';
  bedrooms: number;
  bathrooms: number;
  area: string; // e.g., "1200 Sq. Ft."
  imageUrl: string;
}

export interface NavItem {
  label: string;
  href: string;
}
