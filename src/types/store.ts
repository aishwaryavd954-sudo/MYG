export type CategoryId =
  | 'smartphones'
  | 'laptops-computers'
  | 'televisions'
  | 'refrigerators'
  | 'washing-machines'
  | 'air-conditioners'
  | 'smart-watches'
  | 'headphones-earbuds'
  | 'speakers'
  | 'kitchen-appliances'
  | 'cameras-accessories'
  | 'other-gadgets';

export type IllustrationKind =
  | 'washing-machine'
  | 'air-conditioner'
  | 'smart-watch'
  | 'speaker'
  | 'espresso-machine'
  | 'induction-oven'
  | 'camera'
  | 'gimbal-accessory'
  | 'tablet-dock'
  | 'air-purifier'
  | 'earbuds'
  | 'soundbar';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: CategoryId;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  fullDescription: string;
  image?: string;
  illustration?: IllustrationKind;
  accentTone?: 'navy' | 'charcoal' | 'slate' | 'cobalt';
  tags: Array<'featured' | 'bestseller' | 'new' | 'offer'>;
  stockCount: number;
  warranty: string;
  deliveryInfo: string;
  features: string[];
  specifications: ProductSpec[];
  reviews: ProductReview[];
  colorOptions?: string[];
}

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  image?: string;
  illustration?: IllustrationKind;
}

export interface CartItem {
  productId: string;
  quantity: number;
  selectedColor?: string;
}

export interface OrderRecord {
  id: string;
  placedAt: string;
  items: Array<{
    productId: string;
    name: string;
    brand: string;
    price: number;
    quantity: number;
    selectedColor?: string;
  }>;
  subtotal: number;
  discount: number;
  shipping: number;
  gst: number;
  total: number;
  paymentMethod: 'upi' | 'card-demo' | 'cod';
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  pincode: string;
  address: string;
}
