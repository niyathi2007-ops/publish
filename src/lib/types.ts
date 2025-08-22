import type { MenuItem } from './data';
import type { RecaptchaVerifier } from 'firebase/auth';

export interface Order {
  flavor: MenuItem | null;
  toppings: MenuItem[];
  size: MenuItem | null;
  total: number;
}

declare global {
  interface Window {
    recaptchaVerifier: RecaptchaVerifier;
  }
}
