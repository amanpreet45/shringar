export type Category =
  | "sarees"
  | "kurta-sets"
  | "lehengas"
  | "salwar-suits"
  | "party-wear"
  | "casual-dresses"
  | "ethnic-fusion";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "out-for-delivery"
  | "delivered"
  | "cancelled"
  | "returned";

export type PaymentMethod = "upi" | "card" | "netbanking" | "cod" | "wallet";

export interface Product {
  id: string;
  name: string;
  brand: string;
  description: string;
  category: Category;
  images: string[];
  price: number;
  originalPrice: number;
  discount: number; // percentage 0-100
  sizes: string[];
  colors: string[];
  material: string;
  stock: number;
  rating: number;
  reviewCount: number;
  tags: string[];
  isFestiveOffer?: boolean;
  isNew?: boolean;
}

export interface CartItem {
  productId: string;
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  totalSavings: number;
}

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  brand: string;
  size: string;
  color: string;
  quantity: number;
  price: number;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
}

export interface Order {
  id: string;
  items: OrderItem[];
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  shippingAddress: ShippingAddress;
  totalAmount: number;
  discount: number;
  createdAt: number;
  updatedAt: number;
  trackingId?: string;
  expectedDelivery?: string;
}

export interface UserProfile {
  principal: string;
  name: string;
  email: string;
  phone: string;
  addresses: ShippingAddress[];
  createdAt: number;
}

export interface CategoryMeta {
  id: Category;
  label: string;
  description: string;
  imageUrl?: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "sarees",
    label: "Sarees",
    description: "Silk, Cotton & Designer Sarees",
  },
  {
    id: "kurta-sets",
    label: "Kurta Sets",
    description: "Embroidered & Printed Kurta Sets",
  },
  { id: "lehengas", label: "Lehengas", description: "Bridal & Party Lehengas" },
  {
    id: "salwar-suits",
    label: "Salwar Suits",
    description: "Anarkali, Straight & Patiala Suits",
  },
  {
    id: "party-wear",
    label: "Party Wear",
    description: "Gowns & Festive Dresses",
  },
  {
    id: "casual-dresses",
    label: "Casual Dresses",
    description: "Everyday Ethnic Wear",
  },
  {
    id: "ethnic-fusion",
    label: "Ethnic Fusion",
    description: "Indo-Western & Fusion Styles",
  },
];
