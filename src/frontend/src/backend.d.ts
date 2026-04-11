import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface PlaceOrderRequest {
    paymentMethod: PaymentMethod;
    shippingAddress: Address;
}
export interface Product {
    id: ProductId;
    ratingAvg: bigint;
    inStock: boolean;
    originalPrice: bigint;
    ratingCount: bigint;
    name: string;
    description: string;
    discountPercent: bigint;
    sizes: Array<string>;
    category: Category;
    brand: string;
    colors: Array<string>;
    discountedPrice: bigint;
    fabric: string;
    images: Array<string>;
}
export interface UserProfile {
    userId: UserId;
    name: string;
    createdAt: bigint;
    email: string;
    addresses: Array<Address>;
    phone: string;
}
export interface Address {
    city: string;
    fullName: string;
    line1: string;
    line2: string;
    state: string;
    phone: string;
    pincode: string;
}
export interface OrderItem {
    color: string;
    size: string;
    productId: bigint;
    productName: string;
    quantity: bigint;
    price: bigint;
}
export interface Order {
    id: OrderId;
    status: OrderStatus;
    paymentMethod: PaymentMethod;
    userId: UserId;
    createdAt: bigint;
    updatedAt: bigint;
    totalAmount: bigint;
    shippingAddress: Address;
    items: Array<OrderItem>;
}
export interface ProductFilter {
    minRating?: bigint;
    color?: string;
    size?: string;
    maxPrice?: bigint;
    category?: Category;
    keyword?: string;
    minPrice?: bigint;
}
export type UserId = Principal;
export interface Wishlist {
    productIds: Array<ProductId>;
    userId: UserId;
}
export interface Cart {
    userId: UserId;
    updatedAt: bigint;
    items: Array<CartItem>;
}
export type ProductId = bigint;
export interface CartItem {
    color: string;
    size: string;
    productId: ProductId;
    quantity: bigint;
}
export type OrderId = bigint;
export enum Category {
    salwar = "salwar",
    ethnic = "ethnic",
    saree = "saree",
    casual = "casual",
    partyWear = "partyWear",
    kurta = "kurta"
}
export enum OrderStatus {
    shipped = "shipped",
    cancelled = "cancelled",
    pending = "pending",
    delivered = "delivered",
    confirmed = "confirmed"
}
export enum PaymentMethod {
    cod = "cod",
    upi = "upi",
    card = "card",
    netBanking = "netBanking"
}
export interface backendInterface {
    addToCart(item: CartItem): Promise<void>;
    addToWishlist(productId: ProductId): Promise<void>;
    clearCart(): Promise<void>;
    filterProducts(filter: ProductFilter): Promise<Array<Product>>;
    getCart(): Promise<Cart>;
    getMyOrders(): Promise<Array<Order>>;
    getMyProfile(): Promise<UserProfile | null>;
    getOrder(orderId: OrderId): Promise<Order | null>;
    getProduct(id: ProductId): Promise<Product | null>;
    getProducts(): Promise<Array<Product>>;
    getWishlist(): Promise<Wishlist>;
    placeOrder(req: PlaceOrderRequest): Promise<Order>;
    removeFromCart(productId: bigint, size: string, color: string): Promise<void>;
    removeFromWishlist(productId: ProductId): Promise<void>;
    saveProfile(profile: UserProfile): Promise<void>;
    searchProducts(keyword: string): Promise<Array<Product>>;
    updateCartQuantity(productId: bigint, size: string, color: string, quantity: bigint): Promise<void>;
}
