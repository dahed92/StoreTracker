export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
}

export interface AddCartItemPayload {
  id: string;
  name: string;
  price: number;
  quantity?: number;
}

export interface UpdateCartQuantityPayload {
  id: string;
  quantity: number;
}
