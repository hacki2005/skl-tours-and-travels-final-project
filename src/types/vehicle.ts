export interface Vehicle {
  id: string;
  name: string;
  seats: string;
  plans: { km: 100 | 200; price: number }[];
  extraKmRate?: number;
  active: boolean;
}
