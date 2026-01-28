export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  unit: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export type RecipeState = 'idle' | 'loading' | 'success' | 'error';
