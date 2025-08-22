export type MenuItem = {
  id: string;
  name: string;
  price: number;
  icon?: React.ComponentType<{ className?: string }>;
};

export const flavors: MenuItem[] = [
  { id: 'vanilla', name: 'Classic Vanilla', price: 2.00 },
  { id: 'chocolate', name: 'Rich Chocolate', price: 2.50 },
  { id: 'strawberry', name: 'Sweet Strawberry', price: 2.50 },
  { id: 'mint', name: 'Mint Chocolate Chip', price: 3.00 },
  { id: 'cookie', name: 'Cookies & Cream', price: 3.00 },
  { id: 'caramel', name: 'Salted Caramel', price: 3.50 },
];

export const toppings: MenuItem[] = [
  { id: 'sprinkles', name: 'Rainbow Sprinkles', price: 0.50 },
  { id: 'fudge', name: 'Hot Fudge', price: 0.75 },
  { id: 'nuts', name: 'Chopped Nuts', price: 0.75 },
  { id: 'cherry', name: 'Maraschino Cherry', price: 0.25 },
  { id: 'whip', name: 'Whipped Cream', price: 0.50 },
];

export const sizes: MenuItem[] = [
  { id: 'small', name: 'Small (1 Scoop)', price: 0 },
  { id: 'medium', name: 'Medium (2 Scoops)', price: 1.50 },
  { id: 'large', name: 'Large (3 Scoops)', price: 2.50 },
];
