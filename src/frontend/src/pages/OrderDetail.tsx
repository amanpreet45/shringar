import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/hooks/useAuth";
import { getOrderForUser } from "@/lib/orders";
import { cn } from "@/lib/utils";
import type { OrderStatus } from "@/types";
import { Link, useParams } from "@tanstack/react-router";
import {
  CheckCircle2,
  ChevronLeft,
  Circle,
  CreditCard,
  MapPin,
  Package,
  Truck,
} from "lucide-react";

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

interface TimelineStep {
  key: OrderStatus;
  label: string;
  description: string;
}

const TIMELINE_STEPS: TimelineStep[] = [
  { key: "confirmed", label: "Order Placed", description: "Order received" },
  {
    key: "processing",
    label: "Confirmed",
    description: "Seller confirmed",
  },
  { key: "shipped", label: "Shipped", description: "On the way" },
  {
    key: "out-for-delivery",
    label: "Out for Delivery",
    description: "Arriving today",
  },
  { key: "delivered", label: "Delivered", description: "Enjoy your order!" },
];

const STATUS_ORDER: OrderStatus[] = [
  "confirmed",
  "processing",
  "shipped",
  "out-for-delivery",
  "delivered",
];

function statusConfig(status: OrderStatus): {
  className: string;
  label: string;
} {
  const map: Record<OrderStatus, { className: string; label: string }> = {
    pending: {
      className: "bg-amber-50 text-amber-700 border border-amber-200",
      label: "Pending",
    },
    confirmed: {
      className: "bg-accent/15 text-accent-foreground border border-accent/30",
      label: "Confirmed",
    },
    processing: {
      className: "bg-accent/15 text-accent-foreground border border-accent/30",
      label: "Processing",
    },
    shipped: {
      className: "bg-primary/10 text-primary border border-primary/20",
      label: "Shipped",
    },
    "out-for-delivery": {
      className: "bg-primary/15 text-primary border border-primary/30",
      label: "Out for Delivery",
    },
    delivered: {
      className: "bg-emerald-50 text-emerald-700 border border-emerald-200",
      label: "Delivered",
    },
    cancelled: {
      className:
        "bg-destructive/8 text-destructive border border-destructive/20",
      label: "Cancelled",
    },
    returned: {
      className: "bg-muted text-muted-foreground border border-border",
      label: "Returned",
    },
  };
  return (
    map[status] ?? {
      className: "bg-muted text-muted-foreground border border-border",
      label: status,
    }
  );
}

// Sample order data by ID
const ORDERS_MAP: Record<
  string,
  {
    id: string;
    date: string;
    status: OrderStatus;
    total: number;
    savings: number;
    paymentMethod: string;
    trackingId?: string;
    expectedDelivery?: string;
    shippingAddress: {
      fullName: string;
      phone: string;
      addressLine1: string;
      addressLine2?: string;
      city: string;
      state: string;
      pincode: string;
    };
    items: {
      id: string;
      name: string;
      brand: string;
      size: string;
      color: string;
      qty: number;
      price: number;
      image: string;
    }[];
  }
> = {
  "SHR-2026-0041": {
    id: "SHR-2026-0041",
    date: "Apr 8, 2026",
    status: "delivered",
    total: 18500,
    savings: 5500,
    paymentMethod: "UPI (GPay)",
    trackingId: "TRK-IND-98765",
    expectedDelivery: "Apr 14, 2026",
    shippingAddress: {
      fullName: "Priya Sharma",
      phone: "98765 43210",
      addressLine1: "Flat 4B, Sunflower Apts, Andheri West",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400053",
    },
    items: [
      {
        id: "p1",
        name: "Handloom Kanchipuram Silk Saree",
        brand: "Simran's Vastra Luxe",
        size: "Free Size",
        color: "Burgundy",
        qty: 1,
        price: 18500,
        image: "/assets/generated/saree-kanchipuram.dim_600x800.jpg",
      },
    ],
  },
  "SHR-2026-0039": {
    id: "SHR-2026-0039",
    date: "Mar 25, 2026",
    status: "shipped",
    total: 22299,
    savings: 3700,
    paymentMethod: "HDFC Debit Card",
    trackingId: "TRK-IND-97441",
    expectedDelivery: "Apr 13, 2026",
    shippingAddress: {
      fullName: "Priya Sharma",
      phone: "98765 43210",
      addressLine1: "Flat 4B, Sunflower Apts, Andheri West",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400053",
    },
    items: [
      {
        id: "p2",
        name: "Embellished Anarkali Suit",
        brand: "Simran's Vastra Luxe",
        size: "M",
        color: "Maroon",
        qty: 1,
        price: 15800,
        image: "/assets/generated/anarkali-suit.dim_600x800.jpg",
      },
      {
        id: "p3",
        name: "Printed Cotton Kurta Set",
        brand: "Simran's Vastra Daily",
        size: "M",
        color: "Indigo",
        qty: 2,
        price: 2499,
        image: "/assets/generated/kurta-cotton.dim_600x800.jpg",
      },
    ],
  },
};

export function OrderDetailPage() {
  const { orderId } = useParams({ from: "/orders/$orderId" });
  const { isAuthenticated, userId, login } = useAuth();
  const order = userId ? getOrderForUser(userId, orderId) : null;

  if (!isAuthenticated) {
    return (
      <div className="max-w-sm mx-auto py-24 text-center space-y-4">
        <Package
          size={40}
          className="mx-auto text-primary/40"
          strokeWidth={1.5}
        />
        <h1 className="font-display text-2xl font-bold text-foreground">
          Login to view this order
        </h1>
        <p className="text-sm text-muted-foreground">
          Order details are private to your account.
        </p>
        <Button className="bg-primary text-primary-foreground" onClick={login}>
          Login
        </Button>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-sm mx-auto py-24 text-center space-y-4">
        <Package
          size={40}
          className="mx-auto text-primary/40"
          strokeWidth={1.5}
        />
        <h1 className="font-display text-2xl font-bold text-foreground">
          Order not found
        </h1>
        <p className="text-sm text-muted-foreground">
          This order is not linked to your account.
        </p>
        <Button asChild className="bg-primary text-primary-foreground">
          <Link to="/orders">Back to My Orders</Link>
        </Button>
      </div>
    );
  }

  const currentStepIdx = STATUS_ORDER.indexOf(order.status);
  const isCancelled = order.status === "cancelled";
  const { className: statusClass, label: statusLabel } = statusConfig(
    order.status,
  );

  return (
    <div className="max-w-3xl space-y-5" data-ocid="order-detail-page">
      {/* Back nav */}
      <Link
        to="/orders"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
        data-ocid="order-detail-back-link"
      >
        <ChevronLeft size={14} /> Back to Orders
      </Link>

      {/* Header */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="font-mono text-xs text-muted-foreground tracking-wide">
              Order ID
            </p>
            <h1 className="font-display text-xl font-bold text-foreground mt-0.5">
              #{order.id}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Placed on {order.date}
            </p>
          </div>
          <Badge
            className={cn(
              "text-xs font-semibold px-3 py-1.5 self-start sm:self-auto",
              statusClass,
            )}
          >
            {statusLabel}
          </Badge>
        </div>

        {order.expectedDelivery && !isCancelled && (
          <div className="mt-3 pt-3 border-t border-border flex flex-wrap gap-4 text-sm">
            <span className="text-muted-foreground">
              Expected:{" "}
              <span className="font-semibold text-foreground">
                {order.expectedDelivery}
              </span>
            </span>
            {order.trackingId && (
              <span className="text-muted-foreground">
                Tracking:{" "}
                <span className="font-mono text-xs font-semibold text-primary">
                  {order.trackingId}
                </span>
              </span>
            )}
          </div>
        )}
      </div>

      {/* Status timeline */}
      {!isCancelled && (
        <div
          className="bg-card border border-border rounded-xl p-5"
          data-ocid="order-tracking"
        >
          <h2 className="font-display text-sm font-bold text-foreground mb-5 flex items-center gap-2">
            <Truck size={15} className="text-primary" /> Order Progress
          </h2>

          {/* Desktop horizontal timeline */}
          <div className="hidden sm:block">
            <div className="flex items-center">
              {TIMELINE_STEPS.map((step, i) => {
                const isCompleted = i <= currentStepIdx;
                const isCurrent = i === currentStepIdx;
                return (
                  <div
                    key={step.key}
                    className={cn(
                      "flex items-center",
                      i < TIMELINE_STEPS.length - 1 ? "flex-1" : "",
                    )}
                  >
                    <div className="flex flex-col items-center">
                      <div
                        className={cn(
                          "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors",
                          isCompleted
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground",
                          isCurrent && "ring-2 ring-primary ring-offset-2",
                        )}
                      >
                        {isCompleted ? (
                          <CheckCircle2 size={16} />
                        ) : (
                          <Circle size={14} />
                        )}
                      </div>
                    </div>
                    {i < TIMELINE_STEPS.length - 1 && (
                      <div
                        className={cn(
                          "flex-1 h-0.5 mx-1 transition-colors",
                          i < currentStepIdx ? "bg-primary" : "bg-muted",
                        )}
                      />
                    )}
                  </div>
                );
              })}
            </div>
            <div className="flex mt-2">
              {TIMELINE_STEPS.map((step, i) => {
                const isCompleted = i <= currentStepIdx;
                return (
                  <div
                    key={step.key}
                    className={cn(
                      "text-[10px] leading-tight",
                      i === 0
                        ? "text-left"
                        : i === TIMELINE_STEPS.length - 1
                          ? "text-right"
                          : "text-center",
                      i < TIMELINE_STEPS.length - 1 ? "flex-1" : "",
                    )}
                  >
                    <p
                      className={cn(
                        "font-semibold",
                        isCompleted ? "text-primary" : "text-muted-foreground",
                      )}
                    >
                      {step.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile vertical timeline */}
          <div className="sm:hidden space-y-1">
            {TIMELINE_STEPS.map((step, i) => {
              const isCompleted = i <= currentStepIdx;
              const isCurrent = i === currentStepIdx;
              return (
                <div key={step.key} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div
                      className={cn(
                        "w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0",
                        isCompleted
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground",
                        isCurrent && "ring-2 ring-primary ring-offset-1",
                      )}
                    >
                      {isCompleted ? (
                        <CheckCircle2 size={13} />
                      ) : (
                        <Circle size={12} />
                      )}
                    </div>
                    {i < TIMELINE_STEPS.length - 1 && (
                      <div
                        className={cn(
                          "w-0.5 flex-1 my-1 min-h-[1.5rem]",
                          i < currentStepIdx ? "bg-primary/40" : "bg-border",
                        )}
                      />
                    )}
                  </div>
                  <div className="pb-3">
                    <p
                      className={cn(
                        "text-sm font-semibold",
                        isCompleted
                          ? "text-foreground"
                          : "text-muted-foreground",
                      )}
                    >
                      {step.label}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Items ordered */}
      <div
        className="bg-card border border-border rounded-xl p-5 space-y-4"
        data-ocid="order-items"
      >
        <h2 className="font-display text-sm font-bold text-foreground flex items-center gap-2">
          <Package size={15} className="text-primary" /> Items Ordered
        </h2>

        <div className="space-y-3">
          {order.items.map((item) => (
            <div key={item.id} className="flex gap-3">
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-20 object-cover rounded-lg flex-shrink-0 border border-border"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold text-primary uppercase tracking-widest">
                  {item.brand}
                </p>
                <h3 className="text-sm font-semibold text-foreground mt-0.5 line-clamp-2">
                  {item.name}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Size: {item.size} · Color: {item.color} · Qty: {item.qty}
                </p>
                <p className="text-sm font-bold text-foreground mt-1">
                  {formatPrice(item.price)}
                  {item.qty > 1 && (
                    <span className="text-xs font-normal text-muted-foreground ml-1">
                      × {item.qty}
                    </span>
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>

        <Separator />

        {/* Price breakdown */}
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span>{formatPrice(order.total + order.savings)}</span>
          </div>
          <div className="flex justify-between text-emerald-700">
            <span>Discount applied</span>
            <span>-{formatPrice(order.savings)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Delivery</span>
            <span className="text-emerald-700 font-medium">FREE</span>
          </div>
          <Separator />
          <div className="flex justify-between font-bold text-base">
            <span>Total Paid</span>
            <span>{formatPrice(order.total)}</span>
          </div>
          {order.savings > 0 && (
            <p className="text-xs text-emerald-700 font-medium">
              You saved {formatPrice(order.savings)} on this order 🎉
            </p>
          )}
        </div>
      </div>

      {/* Delivery & Payment */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div
          className="bg-card border border-border rounded-xl p-4"
          data-ocid="order-shipping-address"
        >
          <h3 className="font-display text-sm font-bold text-foreground mb-3 flex items-center gap-2">
            <MapPin size={14} className="text-primary" /> Delivery Address
          </h3>
          <div className="text-sm space-y-0.5">
            <p className="font-semibold text-foreground">
              {order.shippingAddress.fullName}
            </p>
            <p className="text-muted-foreground">
              {order.shippingAddress.addressLine1}
            </p>
            {order.shippingAddress.addressLine2 && (
              <p className="text-muted-foreground">
                {order.shippingAddress.addressLine2}
              </p>
            )}
            <p className="text-muted-foreground">
              {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
              {order.shippingAddress.pincode}
            </p>
            <p className="text-muted-foreground mt-1">
              📞 {order.shippingAddress.phone}
            </p>
          </div>
        </div>

        <div
          className="bg-card border border-border rounded-xl p-4"
          data-ocid="order-payment-info"
        >
          <h3 className="font-display text-sm font-bold text-foreground mb-3 flex items-center gap-2">
            <CreditCard size={14} className="text-primary" /> Payment
          </h3>
          <p className="text-sm text-muted-foreground">{order.paymentMethod}</p>
          <p className="text-base font-bold text-foreground mt-1">
            {formatPrice(order.total)}
          </p>
          <p className="text-xs text-emerald-700 font-medium mt-0.5">
            Payment successful
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          asChild
          variant="outline"
          className="flex-1"
          data-ocid="order-detail-back-btn"
        >
          <Link to="/orders">← Back to Orders</Link>
        </Button>
        <Button
          asChild
          className="flex-1 bg-primary text-primary-foreground gap-2"
          data-ocid="order-detail-shop-more-btn"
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
            <Package size={15} /> Shop More
          </Link>
        </Button>
      </div>
    </div>
  );
}
