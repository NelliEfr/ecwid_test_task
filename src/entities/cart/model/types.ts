export type CartLine = {
  productId: number;
  title: string;
  price: number; 
  imageUrl?: string;
  qty: number;
};

export interface CartState {
  byId: Record<number, CartLine>;
  ids: number[];
}
