import { useCartContext } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

const DELIVERY_THRESHOLD = 999;
const DELIVERY_FEE = 99;

export function CartPage() {
  const { items, totalPrice, totalSavings, removeItem, updateQuantity } =
    useCartContext();

  const deliveryFee = totalPrice >= DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const grandTotal = totalPrice + deliveryFee;

  if (items.length === 0) {
    return (
      <motion.div
        className="flex flex-col items-center justify-center py-24 gap-5"
        data-ocid="cart-empty-state"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center">
          <ShoppingBag
            size={40}
            className="text-muted-foreground/50"
            strokeWidth={1.5}
          />
        </div>
        <div className="text-center space-y-1.5">
          <h2 className="font-display text-2xl font-bold text-foreground">
            Your bag is empty
          </h2>
          <p className="text-muted-foreground text-sm max-w-xs">
            Looks like you haven't added anything yet. Explore our collection of
            beautiful Indian ethnic wear.
          </p>
        </div>
        <Button
          asChild
          className="bg-primary text-primary-foreground mt-2 h-11 px-8 font-semibold"
        >
          <Link
            to="/products"
            search={{
              category: undefined,
              q: undefined,
              isFestiveOffer: undefined,
              isNew: undefined,
              sort: undefined,
            }}
          >
            Start Shopping
          </Link>
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6" data-ocid="cart-page">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-foreground">
          Shopping Bag
        </h1>
        <span className="text-sm text-muted-foreground">
          {items.length} {items.length === 1 ? "item" : "items"}
        </span>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 items-start">
        {/* Cart items list */}
        <div className="lg:col-span-2 space-y-3">
          <AnimatePresence initial={false}>
            {items.map((item, index) => {
              const discountPct = Math.round(
                (1 - item.product.price / item.product.originalPrice) * 100,
              );
              return (
                <motion.div
                  key={`${item.productId}-${item.size}-${item.color}`}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -40, height: 0, marginBottom: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="bg-card border border-border rounded-xl p-4 flex gap-4"
                  data-ocid="cart-item"
                >
                  {/* Product image */}
                  <Link
                    to="/products/$productId"
                    params={{ productId: item.productId }}
                    className="flex-shrink-0"
                  >
                    <img
                      src={
                        item.product.images[0] ??
                        "/assets/images/placeholder.svg"
                      }
                      alt={item.product.name}
                      className="w-20 h-26 sm:w-24 sm:h-32 object-cover rounded-lg hover:opacity-90 transition-opacity"
                      style={{ aspectRatio: "3/4" }}
                    />
                  </Link>

                  {/* Item details */}
                  <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                    <p className="text-[10px] font-bold text-primary uppercase tracking-widest">
                      {item.product.brand}
                    </p>
                    <Link
                      to="/products/$productId"
                      params={{ productId: item.productId }}
                    >
                      <h3 className="text-sm font-semibold text-foreground line-clamp-2 hover:text-primary transition-colors">
                        {item.product.name}
                      </h3>
                    </Link>
                    <p className="text-xs text-muted-foreground">
                      Size:{" "}
                      <span className="font-medium text-foreground">
                        {item.size}
                      </span>{" "}
                      · Color:{" "}
                      <span className="font-medium text-foreground">
                        {item.color}
                      </span>
                    </p>

                    {/* Price row */}
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm font-bold text-foreground">
                        {formatPrice(item.product.price)}
                      </span>
                      {item.product.originalPrice > item.product.price && (
                        <>
                          <span className="text-xs text-muted-foreground line-through">
                            {formatPrice(item.product.originalPrice)}
                          </span>
                          {discountPct > 0 && (
                            <Badge className="bg-primary/10 text-primary border-0 text-[10px] font-bold px-1.5 py-0.5">
                              {discountPct}% off
                            </Badge>
                          )}
                        </>
                      )}
                    </div>

                    {/* Quantity + Remove */}
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center border border-border rounded-lg overflow-hidden">
                        <button
                          type="button"
                          className="px-2.5 py-1.5 hover:bg-muted transition-colors disabled:opacity-40"
                          aria-label="Decrease quantity"
                          data-ocid="cart-item-decrease"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.size,
                              item.color,
                              item.quantity - 1,
                            )
                          }
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-sm font-semibold w-7 text-center border-x border-border py-1.5">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className="px-2.5 py-1.5 hover:bg-muted transition-colors disabled:opacity-40"
                          aria-label="Increase quantity"
                          data-ocid="cart-item-increase"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.size,
                              item.color,
                              item.quantity + 1,
                            )
                          }
                          disabled={item.quantity >= item.product.stock}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <button
                        type="button"
                        className="flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive transition-colors"
                        aria-label="Remove item"
                        data-ocid="cart-item-remove"
                        onClick={() =>
                          removeItem(item.productId, item.size, item.color)
                        }
                      >
                        <Trash2 size={13} />
                        <span className="hidden sm:inline">Remove</span>
                      </button>
                    </div>
                  </div>

                  {/* Line total on larger screens */}
                  <div className="hidden sm:flex flex-col items-end justify-between flex-shrink-0">
                    <span className="text-sm font-bold text-foreground">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                    {item.quantity > 1 && (
                      <span className="text-xs text-muted-foreground">
                        {formatPrice(item.product.price)} each
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Order Summary */}
        <motion.div
          className="bg-card border border-border rounded-xl p-5 space-y-4 h-fit sticky top-24"
          data-ocid="cart-order-summary"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <h2 className="font-display text-base font-bold text-foreground">
            Order Summary
          </h2>
          <Separator />

          <div className="space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">
                Subtotal ({items.length} {items.length === 1 ? "item" : "items"}
                )
              </span>
              <span className="font-medium">
                {formatPrice(totalPrice + totalSavings)}
              </span>
            </div>
            {totalSavings > 0 && (
              <div className="flex justify-between text-emerald-700">
                <span className="flex items-center gap-1.5">
                  <Tag size={12} /> Discount
                </span>
                <span className="font-semibold">
                  -{formatPrice(totalSavings)}
                </span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted-foreground">Delivery</span>
              {deliveryFee === 0 ? (
                <span className="font-semibold text-emerald-700">FREE</span>
              ) : (
                <span className="font-medium">{formatPrice(deliveryFee)}</span>
              )}
            </div>
            {deliveryFee > 0 && (
              <p className="text-xs text-muted-foreground bg-muted/40 rounded-lg px-3 py-2">
                Add{" "}
                <span className="font-semibold text-foreground">
                  {formatPrice(DELIVERY_THRESHOLD - totalPrice)}
                </span>{" "}
                more for free delivery
              </p>
            )}
          </div>

          <Separator />

          <div className="flex justify-between font-bold text-base">
            <span>Total</span>
            <span>{formatPrice(grandTotal)}</span>
          </div>

          {totalSavings > 0 && (
            <p className="text-xs text-emerald-700 font-semibold text-center bg-emerald-50/60 rounded-lg py-2">
              🎉 You save {formatPrice(totalSavings)} on this order
            </p>
          )}

          <Button
            asChild
            className="w-full bg-primary text-primary-foreground h-11 font-semibold gap-2 hover:opacity-90 transition-smooth"
            data-ocid="cart-checkout-btn"
          >
            <Link to="/checkout">
              Proceed to Checkout <ArrowRight size={16} />
            </Link>
          </Button>

          <Button asChild variant="ghost" className="w-full text-sm h-9">
            <Link
              to="/products"
              search={{
                category: undefined,
                q: undefined,
                isFestiveOffer: undefined,
                isNew: undefined,
                sort: undefined,
              }}
            >
              Continue Shopping
            </Link>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}

export function CartPageSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-8 w-48" />
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="bg-card border border-border rounded-xl p-4 flex gap-4"
            >
              <Skeleton className="w-20 h-26 rounded-lg" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-4 w-48" />
                <Skeleton className="h-3 w-32" />
                <Skeleton className="h-8 w-28 mt-2" />
              </div>
            </div>
          ))}
        </div>
        <Skeleton className="h-64 rounded-xl" />
      </div>
    </div>
  );
}
