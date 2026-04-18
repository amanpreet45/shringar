import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { getOrdersForUser } from "@/lib/orders";
import { cn } from "@/lib/utils";
import type { OrderStatus } from "@/types";
import { Link } from "@tanstack/react-router";
import { ChevronRight, Package, ShoppingBag } from "lucide-react";

interface OrderSummary {
  id: string;
  date: string;
  status: OrderStatus;
  total: number;
  itemCount: number;
  items: { name: string; image: string }[];
}

function statusConfig(status: OrderStatus): {
  className: string;
  label: string;
  dotColor: string;
} {
  const map: Record<
    OrderStatus,
    { className: string; label: string; dotColor: string }
  > = {
    pending: {
      className: "bg-amber-50 text-amber-700 border-amber-200",
      label: "Pending",
      dotColor: "bg-amber-500",
    },
    confirmed: {
      className: "bg-accent/15 text-accent-foreground border-accent/30",
      label: "Confirmed",
      dotColor: "bg-accent",
    },
    processing: {
      className: "bg-accent/15 text-accent-foreground border-accent/30",
      label: "Processing",
      dotColor: "bg-accent",
    },
    shipped: {
      className: "bg-primary/10 text-primary border-primary/20",
      label: "Shipped",
      dotColor: "bg-primary",
    },
    "out-for-delivery": {
      className: "bg-primary/15 text-primary border-primary/30",
      label: "Out for Delivery",
      dotColor: "bg-primary",
    },
    delivered: {
      className: "bg-emerald-50 text-emerald-700 border-emerald-200",
      label: "Delivered",
      dotColor: "bg-emerald-500",
    },
    cancelled: {
      className: "bg-destructive/8 text-destructive border-destructive/20",
      label: "Cancelled",
      dotColor: "bg-destructive",
    },
    returned: {
      className: "bg-muted text-muted-foreground border-border",
      label: "Returned",
      dotColor: "bg-muted-foreground",
    },
  };
  return (
    map[status] ?? {
      className: "bg-muted text-muted-foreground border-border",
      label: status,
      dotColor: "bg-muted-foreground",
    }
  );
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function OrdersPage() {
  const { isAuthenticated, userId, login } = useAuth();
  const orders: OrderSummary[] = userId
    ? getOrdersForUser(userId).map((order) => ({
        id: order.id,
        date: order.date,
        status: order.status,
        total: order.total,
        itemCount: order.items.reduce((sum, item) => sum + item.qty, 0),
        items: order.items.map((item) => ({
          name: item.name,
          image: item.image,
        })),
      }))
    : [];

  if (!isAuthenticated) {
    return (
      <div
        className="flex flex-col items-center justify-center py-24 gap-4 text-center"
        data-ocid="orders-login-state"
      >
        <div className="w-20 h-20 rounded-full bg-primary/8 flex items-center justify-center">
          <Package size={36} className="text-primary/40" strokeWidth={1.5} />
        </div>
        <h2 className="font-display text-2xl font-bold text-foreground">
          Login to view your orders
        </h2>
        <p className="text-muted-foreground text-sm max-w-xs">
          Your order history is private to your account.
        </p>
        <Button
          className="bg-primary text-primary-foreground mt-2"
          onClick={login}
        >
          Login
        </Button>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-24 gap-4 text-center"
        data-ocid="orders-empty-state"
      >
        <div className="w-20 h-20 rounded-full bg-primary/8 flex items-center justify-center">
          <Package size={36} className="text-primary/40" strokeWidth={1.5} />
        </div>
        <h2 className="font-display text-2xl font-bold text-foreground">
          No orders yet
        </h2>
        <p className="text-muted-foreground text-sm max-w-xs">
          Your past orders will appear here. Start shopping to see them.
        </p>
        <Button
          asChild
          className="bg-primary text-primary-foreground mt-2 gap-2"
          data-ocid="orders-empty-shop-btn"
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
            <ShoppingBag size={15} /> Start Shopping
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-5 max-w-3xl" data-ocid="orders-page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            My Orders
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {orders.length} orders placed
          </p>
        </div>
      </div>

      {/* Orders list */}
      <div className="space-y-3">
        {orders.map((order) => {
          const { className, label, dotColor } = statusConfig(order.status);
          return (
            <Link
              key={order.id}
              to="/orders/$orderId"
              params={{ orderId: order.id }}
              className="block bg-card border border-border rounded-xl p-4 hover:shadow-md transition-smooth group"
              data-ocid="order-list-item"
            >
              <div className="flex items-start justify-between gap-3">
                {/* Images + info */}
                <div className="flex gap-3 min-w-0 flex-1">
                  {/* Stacked thumbnails */}
                  <div className="relative flex-shrink-0 w-14">
                    {order.items.slice(0, 2).map((item, i) => (
                      <img
                        key={item.name}
                        src={item.image}
                        alt={item.name}
                        className={cn(
                          "w-14 h-16 object-cover rounded-lg border border-border",
                          i === 1
                            ? "absolute top-2 left-2 opacity-70"
                            : "relative",
                        )}
                      />
                    ))}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[11px] text-muted-foreground tracking-wide">
                      #{order.id}
                    </p>
                    <h3 className="text-sm font-semibold text-foreground mt-0.5 line-clamp-1">
                      {order.items[0]?.name}
                    </h3>
                    {order.itemCount > 1 && (
                      <p className="text-xs text-muted-foreground">
                        +{order.itemCount - 1} more item
                        {order.itemCount > 2 ? "s" : ""}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground mt-1">
                      {order.date}
                    </p>

                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                      <Badge
                        className={cn(
                          "text-[10px] font-semibold border px-2 py-0.5 flex items-center gap-1",
                          className,
                        )}
                      >
                        <span
                          className={cn("w-1.5 h-1.5 rounded-full", dotColor)}
                        />
                        {label}
                      </Badge>
                      <span className="text-sm font-bold text-foreground">
                        {formatPrice(order.total)}
                      </span>
                    </div>
                  </div>
                </div>

                <ChevronRight
                  size={18}
                  className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 mt-1"
                />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
