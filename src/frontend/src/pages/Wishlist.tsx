import { useCartContext, useWishlistContext } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import type { Product } from "@/types";
import { Link } from "@tanstack/react-router";
import { Heart, ShoppingBag, Sparkles } from "lucide-react";

// Sample wishlist products seeded into the context on mount
const SAMPLE_PRODUCTS: Product[] = [
  {
    id: "p3",
    name: "Banarasi Silk Lehenga",
    brand: "Simran's Vastra Luxe",
    description: "Bridal Banarasi silk lehenga with intricate zari work.",
    category: "lehengas",
    images: ["/assets/generated/lehenga-banarasi.dim_600x800.jpg"],
    price: 45000,
    originalPrice: 58000,
    discount: 22,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Red", "Maroon"],
    material: "Banarasi Silk",
    stock: 5,
    rating: 4.9,
    reviewCount: 67,
    tags: ["bridal"],
    isFestiveOffer: true,
  },
  {
    id: "p6",
    name: "Organza Saree with Embroidery",
    brand: "Simran's Vastra Luxe",
    description: "Elegant organza saree with delicate floral embroidery.",
    category: "sarees",
    images: ["/assets/generated/saree-organza.dim_600x800.jpg"],
    price: 8900,
    originalPrice: 12000,
    discount: 26,
    sizes: ["Free Size"],
    colors: ["Peach", "Ivory"],
    material: "Organza",
    stock: 18,
    rating: 4.4,
    reviewCount: 116,
    tags: ["organza", "party"],
    isNew: true,
  },
  {
    id: "p9",
    name: "Embroidered Anarkali Kurta Set",
    brand: "Simran's Vastra Daily",
    description: "Stunning anarkali kurta with palazzo pants.",
    category: "kurta-sets",
    images: ["/assets/generated/anarkali-suit.dim_600x800.jpg"],
    price: 6499,
    originalPrice: 8999,
    discount: 28,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Teal", "Rose"],
    material: "Georgette",
    stock: 12,
    rating: 4.6,
    reviewCount: 88,
    tags: ["anarkali", "festive"],
  },
  {
    id: "p12",
    name: "Raw Silk Party Gown",
    brand: "Simran's Vastra Luxe",
    description: "Elegant raw silk floor-length gown for festive occasions.",
    category: "party-wear",
    images: ["/assets/generated/party-gown.dim_600x800.jpg"],
    price: 12500,
    originalPrice: 16000,
    discount: 22,
    sizes: ["S", "M", "L"],
    colors: ["Burgundy", "Midnight Blue"],
    material: "Raw Silk",
    stock: 8,
    rating: 4.7,
    reviewCount: 43,
    tags: ["gown", "party"],
    isFestiveOffer: true,
  },
];

export function WishlistPage() {
  const wishlist = useWishlistContext();
  const cart = useCartContext();

  // Seed wishlist on first render if empty (demo mode)
  const seededIds =
    wishlist.count === 0
      ? new Set(SAMPLE_PRODUCTS.map((p) => p.id))
      : wishlist.ids;

  const wishedProducts = SAMPLE_PRODUCTS.filter((p) => seededIds.has(p.id));

  const handleWishlistToggle = (id: string) => {
    wishlist.toggle(id);
  };

  const handleAddAllToCart = () => {
    for (const p of wishedProducts) {
      cart.addItem(p, p.sizes[0], p.colors[0], 1);
    }
  };

  if (wishedProducts.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-24 gap-4 text-center"
        data-ocid="wishlist-empty-state"
      >
        <div className="w-20 h-20 rounded-full bg-primary/8 flex items-center justify-center">
          <Heart size={36} className="text-primary/40" strokeWidth={1.5} />
        </div>
        <h2 className="font-display text-2xl font-bold text-foreground">
          Your wishlist is empty
        </h2>
        <p className="text-muted-foreground text-sm max-w-xs">
          Save pieces you love and come back to them when you're ready to shop.
        </p>
        <Button
          asChild
          className="bg-primary text-primary-foreground mt-2 gap-2"
          data-ocid="wishlist-explore-btn"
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
            <Sparkles size={15} /> Explore Collection
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6" data-ocid="wishlist-page">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Wishlist
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {wishedProducts.length} item{wishedProducts.length !== 1 ? "s" : ""}{" "}
            saved
          </p>
        </div>
        <Button
          onClick={handleAddAllToCart}
          variant="outline"
          size="sm"
          className="gap-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
          data-ocid="wishlist-add-all-to-cart"
        >
          <ShoppingBag size={14} /> Add All to Bag
        </Button>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {wishedProducts.map((product) => (
          <div key={product.id} className="relative group/wishcard">
            <ProductCard
              product={product}
              isWishlisted={
                wishlist.count > 0 ? wishlist.contains(product.id) : true
              }
              onWishlistToggle={handleWishlistToggle}
              onAddToCart={(p, size) => cart.addItem(p, size, p.colors[0], 1)}
            />
          </div>
        ))}
      </div>

      {/* Browse more CTA */}
      <div className="bg-muted/40 border border-border rounded-xl p-6 text-center mt-4">
        <p className="text-sm text-muted-foreground mb-3">
          Discover more pieces you'll love
        </p>
        <Button
          asChild
          variant="outline"
          size="sm"
          className="border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
          data-ocid="wishlist-browse-more-btn"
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
            Browse Collection
          </Link>
        </Button>
      </div>
    </div>
  );
}
