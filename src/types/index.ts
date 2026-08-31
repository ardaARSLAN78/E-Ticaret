export interface CartItem {
  productId: string;
  variantId?: string;
  title: string;
  slug: string;
  sku: string;
  color?: string;
  size?: string;
  price: number;
  originalPrice: number;
  quantity: number;
  image: string;
}

export interface CouponData {
  code: string;
  discountType: 'PERCENT' | 'FIXED';
  discountValue: number;
  minOrderAmount: number;
}

export interface WishlistItem {
  productId: string;
  title: string;
  slug: string;
  price: number;
  discountPrice?: number | null;
  image: string;
  category: string;
}
