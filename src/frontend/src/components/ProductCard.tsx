import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";
import { Link } from "@tanstack/react-router";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  onWishlistToggle?: (id: string) => void;
  isWishlisted?: boolean;
  onAddToCart?: (product: Product, size: string) => void;
  className?: string;
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function ProductCard({
  product,
  onWishlistToggle,
  isWishlisted = false,
  onAddToCart,
  className,
}: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [imageIdx, setImageIdx] = useState(0);

  const currentImage = product.images[imageIdx] || product.images[0];
  const hasDiscount = product.discount > 0;

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onWishlistToggle?.(product.id);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const size = selectedSize || product.sizes[0];
    onAddToCart?.(product, size);
  };

  const handleSizeClick = (e: React.MouseEvent, size: string) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedSize(size);
  };

  return (
    <Link
      to="/products/$productId"
      params={{ productId: product.id }}
      className={cn(
        "group block bg-card border border-border rounded-xl overflow-hidden transition-smooth hover:shadow-md hover:-translate-y-0.5",
        className,
      )}
      data-ocid="product-card"
      onMouseEnter={() => {
        setHovered(true);
        if (product.images.length > 1) setImageIdx(1);
      }}
      onMouseLeave={() => {
        setHovered(false);
        setImageIdx(0);
      }}
    >
      {/* Image container */}
      <div className="relative aspect-[3/4] bg-muted overflow-hidden">
        <img
          src={currentImage}
          alt={product.name}
          className="w-full h-full object-cover transition-smooth group-hover:scale-105"
          loading="lazy"
        />

        {/* Discount badge */}
        {hasDiscount && (
          <div className="absolute top-2 left-2">
            {product.isFestiveOffer ? (
              <Badge className="bg-accent text-accent-foreground text-[10px] font-bold px-2 py-0.5 uppercase tracking-wide">
                Festive Offer
              </Badge>
            ) : (
              <Badge className="bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5">
                {product.discount}% OFF
              </Badge>
            )}
          </div>
        )}

        {/* New badge */}
        {product.isNew && (
          <div className="absolute top-2 left-2">
            <Badge className="bg-accent text-accent-foreground text-[10px] font-bold px-2 py-0.5 uppercase tracking-wide">
              New
            </Badge>
          </div>
        )}

        {/* Wishlist button */}
        <button
          type="button"
          onClick={handleWishlist}
          className={cn(
            "absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center transition-smooth bg-card/80 backdrop-blur-sm",
            isWishlisted
              ? "text-accent"
              : "text-muted-foreground hover:text-accent opacity-0 group-hover:opacity-100",
          )}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          data-ocid="product-card-wishlist-btn"
        >
          <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
        </button>

        {/* Hover overlay: sizes + add to cart */}
        <div
          className={cn(
            "absolute bottom-0 left-0 right-0 bg-card/95 backdrop-blur-sm px-3 py-3 transition-smooth",
            hovered
              ? "translate-y-0 opacity-100"
              : "translate-y-full opacity-0",
          )}
        >
          {/* Size selector */}
          {product.sizes.length > 0 && (
            <div className="flex gap-1.5 mb-2 flex-wrap">
              {product.sizes.map((size) => (
                <button
                  type="button"
                  key={size}
                  onClick={(e) => handleSizeClick(e, size)}
                  className={cn(
                    "text-[10px] font-semibold border rounded px-1.5 py-0.5 transition-colors duration-150",
                    selectedSize === size
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border text-muted-foreground hover:border-primary hover:text-primary",
                  )}
                  data-ocid="product-card-size-btn"
                >
                  {size}
                </button>
              ))}
            </div>
          )}

          <Button
            size="sm"
            className="w-full h-7 text-xs bg-primary text-primary-foreground hover:opacity-90 gap-1.5"
            onClick={handleAddToCart}
            data-ocid="product-card-add-to-cart-btn"
          >
            <ShoppingBag size={12} /> Add to Bag
          </Button>
        </div>
      </div>

      {/* Product info */}
      <div className="p-3">
        <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-0.5">
          {product.brand}
        </p>
        <h3 className="text-sm font-semibold text-foreground line-clamp-2 leading-snug mb-2 min-h-[2.5rem]">
          {product.name}
        </h3>

        {/* Rating */}
        {product.rating > 0 && (
          <div className="flex items-center gap-1 mb-2">
            <div className="flex items-center gap-0.5 bg-primary/10 px-1.5 py-0.5 rounded text-primary">
              <Star size={10} fill="currentColor" />
              <span className="text-[10px] font-bold">
                {product.rating.toFixed(1)}
              </span>
            </div>
            <span className="text-[10px] text-muted-foreground">
              ({product.reviewCount})
            </span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="text-sm font-bold text-foreground">
            {formatPrice(product.price)}
          </span>
          {hasDiscount && (
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
