import type { MenuItem } from './data';

export interface Order {
  flavor: MenuItem | null;
  toppings: MenuItem[];
  size: MenuItem | null;
  total: number;
}
