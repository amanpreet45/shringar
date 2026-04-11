import { useCartContext, useWishlistContext } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import {
  ChevronLeft,
  Heart,
  RotateCcw,
  Share2,
  Shield,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const COLOR_MAP: Record<string, string> = {
  Burgundy: "#6D1A2A",
  Gold: "#C9A84C",
  Maroon: "#800020",
  Navy: "#1B2A5E",
  Red: "#C0392B",
  Pink: "#E8759A",
  Indigo: "#3D3B8E",
  Mustard: "#D4A017",
  Teal: "#3D8B7A",
  Peach: "#FFCBA4",
  Lavender: "#B57BDC",
  Ivory: "#FFFFF0",
  Green: "#2D6A4F",
  Blue: "#2166AC",
  Orange: "#E07B39",
  Purple: "#7B2FA0",
  Yellow: "#E5B800",
  White: "#F5F5F5",
  Black: "#1A1A1A",
  Rust: "#B7410E",
};

const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Handloom Kanchipuram Silk Saree",
    brand: "Simran's Vastra Luxe",
    description:
      "This exquisite Kanchipuram silk saree is woven by master weavers in Tamil Nadu. The intricate zari work depicts traditional temple motifs, making it perfect for weddings and grand festive occasions. The rich luster of the silk and the weight of the gold zari create an heirloom-quality piece that will be treasured for generations.",
    category: "sarees",
    images: [
      "/assets/generated/saree-kanchipuram.dim_600x800.jpg",
      "/assets/generated/saree-organza.dim_600x800.jpg",
    ],
    price: 18500,
    originalPrice: 24000,
    discount: 23,
    sizes: ["Free Size"],
    colors: ["Burgundy", "Gold"],
    material: "Pure Silk",
    stock: 12,
    rating: 4.7,
    reviewCount: 142,
    tags: ["wedding", "festive", "bridal"],
    isFestiveOffer: true,
  },
  {
    id: "p2",
    name: "Embellished Anarkali Suit",
    brand: "Simran's Vastra Luxe",
    description:
      "A statement Anarkali suit featuring heavy hand embroidery with mirror work and thread work. The floor-length silhouette flatters all body types and the churidar adds a touch of traditional elegance.",
    category: "salwar-suits",
    images: ["/assets/generated/anarkali-suit.dim_600x800.jpg"],
    price: 15800,
    originalPrice: 22000,
    discount: 28,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Maroon", "Navy"],
    material: "Georgette",
    stock: 8,
    rating: 4.5,
    reviewCount: 89,
    tags: ["party", "festive", "wedding"],
  },
  {
    id: "p3",
    name: "Banarasi Silk Lehenga",
    brand: "Simran's Vastra Luxe",
    description:
      "A bridal masterpiece in Banarasi silk with gold zari motifs. Includes a matching blouse and dupatta. The fine weaving and luxurious texture make this a perfect ensemble for the most special occasions.",
    category: "lehengas",
    images: ["/assets/generated/lehenga-banarasi.dim_600x800.jpg"],
    price: 45000,
    originalPrice: 58000,
    discount: 22,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Red", "Pink"],
    material: "Banarasi Silk",
    stock: 5,
    rating: 4.9,
    reviewCount: 67,
    tags: ["bridal", "wedding", "reception"],
    isFestiveOffer: true,
  },
  {
    id: "p4",
    name: "Printed Cotton Kurta Set",
    brand: "Simran's Vastra Daily",
    description:
      "Lightweight block-printed cotton kurta with palazzo pants. The breathable fabric and relaxed fit make it ideal for daily wear, casual outings, and office-appropriate ethnic looks.",
    category: "kurta-sets",
    images: ["/assets/generated/kurta-cotton.dim_600x800.jpg"],
    price: 2499,
    originalPrice: 3499,
    discount: 29,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Indigo", "Mustard"],
    material: "Pure Cotton",
    stock: 45,
    rating: 4.3,
    reviewCount: 203,
    tags: ["casual", "daily", "office"],
    isNew: true,
  },
  {
    id: "p5",
    name: "Velvet Mirror Work Lehenga",
    brand: "Simran's Vastra Luxe",
    description:
      "Statement velvet lehenga with traditional Rajasthani mirror work embroidery. The deep hue and intricate handiwork make it perfect for festive parties and family celebrations.",
    category: "lehengas",
    images: ["/assets/generated/lehenga-velvet.dim_600x800.jpg"],
    price: 28000,
    originalPrice: 35000,
    discount: 20,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Teal", "Burgundy"],
    material: "Velvet",
    stock: 6,
    rating: 4.6,
    reviewCount: 54,
    tags: ["festive", "party", "sangeet"],
  },
  {
    id: "p6",
    name: "Organza Saree with Embroidery",
    brand: "Simran's Vastra Luxe",
    description:
      "Delicate organza saree with hand-embroidered floral motifs and sequin work along the border and pallu. The lightweight fabric drapes beautifully and the embellishments catch the light exquisitely.",
    category: "sarees",
    images: ["/assets/generated/saree-organza.dim_600x800.jpg"],
    price: 8900,
    originalPrice: 12000,
    discount: 26,
    sizes: ["Free Size"],
    colors: ["Peach", "Lavender"],
    material: "Organza",
    stock: 18,
    rating: 4.4,
    reviewCount: 116,
    tags: ["party", "reception", "cocktail"],
    isNew: true,
  },
  {
    id: "p7",
    name: "Festive Sharara Set",
    brand: "Simran's Vastra Luxe",
    description:
      "Stunning sharara set in embroidered net fabric. The flared sharara and heavily embellished kurta create a dramatic look perfect for Eid, Diwali, and festive celebrations.",
    category: "salwar-suits",
    images: ["/assets/generated/anarkali-suit.dim_600x800.jpg"],
    price: 12500,
    originalPrice: 18000,
    discount: 31,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Rust", "Gold"],
    material: "Net with Silk lining",
    stock: 10,
    rating: 4.4,
    reviewCount: 78,
    tags: ["festive", "eid", "diwali"],
    isFestiveOffer: true,
  },
  {
    id: "p8",
    name: "Chanderi Silk Kurta Set",
    brand: "Simran's Vastra Daily",
    description:
      "Elegant Chanderi silk kurta with matching pants and dupatta. Subtle woven patterns and a delicate sheen give this set a refined look suitable for work and casual dining.",
    category: "kurta-sets",
    images: ["/assets/generated/kurta-cotton.dim_600x800.jpg"],
    price: 5800,
    originalPrice: 7500,
    discount: 23,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Ivory", "Peach"],
    material: "Chanderi Silk",
    stock: 22,
    rating: 4.5,
    reviewCount: 134,
    tags: ["office", "casual", "brunch"],
    isNew: true,
  },
];

const OCCASION_TAGS: Record<string, string> = {
  wedding: "Wedding",
  festive: "Festive",
  bridal: "Bridal",
  party: "Party",
  casual: "Casual",
  daily: "Daily Wear",
  office: "Office",
  reception: "Reception",
  sangeet: "Sangeet",
  cocktail: "Cocktail",
  brunch: "Brunch",
  eid: "Eid",
  diwali: "Diwali",
};

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

function StarRating({ rating, count }: { rating: number; count: number }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-0.5">
        {(["1", "2", "3", "4", "5"] as const).map((star, i) => (
          <Star
            key={star}
            size={14}
            className={cn(
              i < full
                ? "text-accent fill-accent"
                : i === full && half
                  ? "text-accent fill-accent/40"
                  : "text-muted-foreground/40 fill-muted-foreground/20",
            )}
          />
        ))}
      </div>
      <span className="text-sm font-semibold text-foreground">
        {rating.toFixed(1)}
      </span>
      <span className="text-sm text-muted-foreground">({count} reviews)</span>
    </div>
  );
}

export function ProductDetailPage() {
  const { productId } = useParams({ from: "/products/$productId" });
  const navigate = useNavigate();
  const cart = useCartContext();
  const wishlist = useWishlistContext();

  const product = PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0];
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [activeImg, setActiveImg] = useState(0);

  const isWishlisted = wishlist.contains(product.id);
  const isInCart = cart.hasItem(product.id, selectedSize, selectedColor);

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category,
  ).slice(0, 4);

  const fallbackRelated =
    relatedProducts.length < 4
      ? [
          ...relatedProducts,
          ...PRODUCTS.filter(
            (p) =>
              p.id !== product.id &&
              !relatedProducts.find((r) => r.id === p.id),
          ).slice(0, 4 - relatedProducts.length),
        ]
      : relatedProducts;

  const handleAddToCart = () => {
    if (isInCart) {
      void navigate({ to: "/cart" });
      return;
    }
    cart.addItem(product, selectedSize, selectedColor);
    toast.success("Added to bag!", {
      description: `${product.name} · ${selectedSize} · ${selectedColor}`,
      action: {
        label: "View Bag",
        onClick: () => void navigate({ to: "/cart" }),
      },
    });
  };

  const handleBuyNow = () => {
    cart.addItem(product, selectedSize, selectedColor);
    void navigate({ to: "/checkout" });
  };

  const handleWishlistToggle = () => {
    wishlist.toggle(product.id);
    toast.success(
      isWishlisted ? "Removed from wishlist" : "Added to wishlist",
      { description: product.name },
    );
  };

  const handleShare = () => {
    void navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied to clipboard!");
  };

  const occasionTags = product.tags
    .filter((t) => OCCASION_TAGS[t])
    .map((t) => OCCASION_TAGS[t]);

  return (
    <div className="space-y-10 pb-12">
      {/* Breadcrumb */}
      <nav
        className="flex items-center gap-1.5 text-sm text-muted-foreground pt-1"
        data-ocid="product-detail-breadcrumb"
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
          className="hover:text-primary flex items-center gap-1 transition-colors"
        >
          <ChevronLeft size={14} />
          <span>All Products</span>
        </Link>
        <span className="text-border">/</span>
        <Link
          to="/products"
          search={{
            category: product.category,
            q: undefined,
            isFestiveOffer: undefined,
            isNew: undefined,
            sort: undefined,
          }}
          className="hover:text-primary transition-colors capitalize"
        >
          {product.category.replace(/-/g, " ")}
        </Link>
        <span className="text-border">/</span>
        <span className="text-foreground line-clamp-1 max-w-[200px]">
          {product.name}
        </span>
      </nav>

      {/* Main product section */}
      <div className="grid md:grid-cols-[1fr_1fr] lg:grid-cols-[480px_1fr] gap-8 lg:gap-14 items-start">
        {/* ── Left: Image gallery ── */}
        <div
          className="space-y-3 sticky top-4"
          data-ocid="product-detail-gallery"
        >
          <div className="aspect-[3/4] bg-muted rounded-2xl overflow-hidden ring-1 ring-border/50">
            <img
              src={product.images[activeImg] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover transition-opacity duration-300"
            />
          </div>

          {/* Thumbnail strip */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {product.images.map((img, i) => (
              <button
                type="button"
                key={img}
                onClick={() => setActiveImg(i)}
                className={cn(
                  "flex-shrink-0 w-16 h-20 sm:w-20 sm:h-24 rounded-xl overflow-hidden border-2 transition-all duration-150",
                  activeImg === i
                    ? "border-primary shadow-sm scale-105"
                    : "border-transparent opacity-70 hover:opacity-100 hover:border-border",
                )}
                data-ocid="product-detail-thumbnail"
                aria-label={`View image ${i + 1}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* ── Right: Product info ── */}
        <div className="space-y-5" data-ocid="product-detail-info">
          {/* Brand + name + badges */}
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <Badge
                variant="outline"
                className="border-primary/40 text-primary text-[10px] font-bold uppercase tracking-widest"
              >
                {product.brand}
              </Badge>
              {product.isFestiveOffer && (
                <Badge className="bg-accent text-accent-foreground text-[10px] font-bold uppercase tracking-wide">
                  Festive Offer
                </Badge>
              )}
              {product.isNew && (
                <Badge className="bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wide">
                  New
                </Badge>
              )}
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground leading-tight">
              {product.name}
            </h1>

            <div className="mt-3">
              <StarRating rating={product.rating} count={product.reviewCount} />
            </div>
          </div>

          {/* Price */}
          <div
            className="flex items-baseline gap-3 flex-wrap"
            data-ocid="product-detail-price"
          >
            <span className="font-display text-3xl font-bold text-foreground">
              {formatPrice(product.price)}
            </span>
            {product.discount > 0 && (
              <>
                <span className="text-base text-muted-foreground line-through">
                  {formatPrice(product.originalPrice)}
                </span>
                <span className="text-sm font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                  {product.discount}% off
                </span>
              </>
            )}
          </div>
          {product.discount > 0 && (
            <p className="text-xs text-muted-foreground -mt-3">
              You save{" "}
              <span className="font-semibold text-primary">
                {formatPrice(product.originalPrice - product.price)}
              </span>{" "}
              on this order
            </p>
          )}

          <Separator />

          {/* Fabric + occasion row */}
          <div className="bg-muted/40 rounded-xl px-4 py-3 flex flex-wrap gap-x-6 gap-y-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-0.5">
                Fabric
              </p>
              <p className="text-sm font-semibold text-foreground">
                {product.material}
              </p>
            </div>
            {occasionTags.length > 0 && (
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                  Occasion
                </p>
                <div className="flex gap-1.5 flex-wrap">
                  {occasionTags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium text-accent-foreground bg-accent/20 border border-accent/30 px-2 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Color selector */}
          {product.colors.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-foreground mb-2.5">
                Color:{" "}
                <span className="font-normal text-muted-foreground">
                  {selectedColor}
                </span>
              </p>
              <div className="flex gap-3 flex-wrap">
                {product.colors.map((color) => {
                  const hex = COLOR_MAP[color] ?? "#888";
                  return (
                    <button
                      type="button"
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      title={color}
                      className={cn(
                        "relative w-8 h-8 rounded-full border-2 transition-all duration-150",
                        selectedColor === color
                          ? "border-primary scale-110 shadow-md"
                          : "border-border hover:border-primary hover:scale-105",
                      )}
                      style={{ backgroundColor: hex }}
                      data-ocid="product-detail-color-btn"
                      aria-label={`Select color ${color}`}
                    >
                      {selectedColor === color && (
                        <span
                          className="absolute inset-0 rounded-full ring-2 ring-primary/40 ring-offset-1"
                          aria-hidden
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Size selector */}
          {product.sizes.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-foreground mb-2.5">
                Size:{" "}
                <span className="font-normal text-muted-foreground">
                  {selectedSize}
                </span>
              </p>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map((size) => (
                  <button
                    type="button"
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "min-w-[44px] h-10 px-3 text-sm border rounded-lg transition-all duration-150 font-semibold",
                      selectedSize === size
                        ? "border-primary bg-primary text-primary-foreground shadow-sm"
                        : "border-border text-muted-foreground hover:border-primary hover:text-foreground",
                    )}
                    data-ocid="product-detail-size-btn"
                    aria-pressed={selectedSize === size}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Availability */}
          <p
            className={cn(
              "text-xs font-semibold",
              product.stock > 5 ? "text-muted-foreground" : "text-destructive",
            )}
          >
            {product.stock > 10
              ? "✓ In Stock"
              : product.stock > 0
                ? `⚠ Only ${product.stock} left in stock — order soon!`
                : "✕ Out of Stock"}
          </p>

          {/* CTA buttons */}
          <div className="flex gap-3 pt-1">
            <Button
              className="flex-1 h-12 font-semibold text-sm gap-2 bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              data-ocid="product-detail-add-to-cart"
            >
              <ShoppingBag size={16} />
              {isInCart ? "Go to Bag" : "Add to Bag"}
            </Button>
            <Button
              variant="outline"
              size="icon"
              className={cn(
                "h-12 w-12 flex-shrink-0 border-border transition-colors",
                isWishlisted && "border-accent/60 bg-accent/10 text-accent",
              )}
              onClick={handleWishlistToggle}
              aria-label={
                isWishlisted ? "Remove from wishlist" : "Add to wishlist"
              }
              data-ocid="product-detail-wishlist-btn"
            >
              <Heart
                size={18}
                fill={isWishlisted ? "currentColor" : "none"}
                className={
                  isWishlisted ? "text-accent" : "text-muted-foreground"
                }
              />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 flex-shrink-0 border-border"
              onClick={handleShare}
              aria-label="Share product"
              data-ocid="product-detail-share-btn"
            >
              <Share2 size={16} className="text-muted-foreground" />
            </Button>
          </div>

          <Button
            className="w-full h-12 font-semibold text-sm bg-accent text-accent-foreground hover:opacity-90 transition-opacity"
            onClick={handleBuyNow}
            disabled={product.stock === 0}
            data-ocid="product-detail-buy-now"
          >
            Buy Now
          </Button>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            {[
              { icon: <Truck size={16} />, label: "Free Delivery above ₹999" },
              { icon: <RotateCcw size={16} />, label: "7-Day Easy Returns" },
              { icon: <Shield size={16} />, label: "100% Authentic" },
            ].map((badge) => (
              <div
                key={badge.label}
                className="flex flex-col items-center gap-1.5 text-center p-2.5 bg-muted/30 rounded-xl border border-border/50"
              >
                <span className="text-primary">{badge.icon}</span>
                <span className="text-[10px] text-muted-foreground leading-tight">
                  {badge.label}
                </span>
              </div>
            ))}
          </div>

          <Separator />

          {/* Description */}
          <div>
            <h3 className="font-display text-base font-bold text-foreground mb-2">
              Product Description
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Product details table */}
          <div className="rounded-xl border border-border overflow-hidden">
            <div className="bg-muted/30 px-4 py-2.5 border-b border-border">
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Product Details
              </p>
            </div>
            <div className="divide-y divide-border/60">
              {[
                { label: "Material", value: product.material },
                {
                  label: "Category",
                  value: product.category
                    .replace(/-/g, " ")
                    .replace(/\b\w/g, (c) => c.toUpperCase()),
                },
                { label: "Brand", value: product.brand },
                {
                  label: "Available Sizes",
                  value: product.sizes.join(", "),
                },
                {
                  label: "Available Colors",
                  value: product.colors.join(", "),
                },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="flex justify-between items-center px-4 py-2.5 text-sm"
                >
                  <span className="text-muted-foreground">{label}</span>
                  <span className="font-medium text-foreground text-right max-w-[60%]">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* You May Also Like */}
      {fallbackRelated.length > 0 && (
        <section data-ocid="product-detail-related">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground">
              You May Also Like
            </h2>
            <Link
              to="/products"
              search={{
                category: product.category,
                q: undefined,
                isFestiveOffer: undefined,
                isNew: undefined,
                sort: undefined,
              }}
              className="text-sm font-semibold text-primary hover:underline flex items-center gap-1 transition-colors"
            >
              View all
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {fallbackRelated.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                isWishlisted={wishlist.contains(p.id)}
                onWishlistToggle={wishlist.toggle}
                onAddToCart={(prod, size) => {
                  cart.addItem(prod, size, prod.colors[0]);
                  toast.success("Added to bag!", { description: prod.name });
                }}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
