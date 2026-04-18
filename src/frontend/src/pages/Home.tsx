import { useCartContext, useWishlistContext } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Category, Product } from "@/types";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Package,
  RefreshCcw,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef } from "react";

const EMPTY_SEARCH = {
  category: undefined,
  q: undefined,
  isFestiveOffer: undefined,
  isNew: undefined,
  sort: undefined,
} as const;

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Handloom Kanchipuram Silk Saree",
    brand: "Aura Luxe",
    description:
      "Pure silk Kanchipuram saree with intricate zari work, perfect for weddings and festive occasions.",
    category: "sarees",
    images: ["/assets/generated/saree-kanchipuram.dim_600x800.jpg"],
    price: 18500,
    originalPrice: 24000,
    discount: 23,
    sizes: ["Free Size"],
    colors: ["Burgundy", "Gold"],
    material: "Pure Silk",
    stock: 12,
    rating: 4.7,
    reviewCount: 142,
    tags: ["silk", "wedding", "festive"],
    isFestiveOffer: true,
  },
  {
    id: "p2",
    name: "Embellished Anarkali Suit",
    brand: "Aura Luxe",
    description:
      "Heavy embroidered Anarkali suit with mirror work and thread embroidery.",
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
    tags: ["anarkali", "embroidered", "party"],
    isFestiveOffer: true,
  },
  {
    id: "p3",
    name: "Banarasi Silk Lehenga",
    brand: "Aura Luxe",
    description:
      "Bridal Banarasi silk lehenga with gold zari motifs and matching dupatta.",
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
    tags: ["bridal", "wedding", "banarasi"],
    isFestiveOffer: true,
  },
  {
    id: "p4",
    name: "Printed Cotton Kurta Set",
    brand: "Aura Daily",
    description:
      "Lightweight block-printed cotton kurta with palazzo pants, perfect for daily wear.",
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
    tags: ["casual", "cotton", "daily"],
    isNew: true,
  },
  {
    id: "p5",
    name: "Velvet Mirror Work Lehenga",
    brand: "Aura Luxe",
    description:
      "Statement velvet lehenga with traditional mirror work embroidery for festive occasions.",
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
    tags: ["velvet", "mirror work", "festive"],
  },
  {
    id: "p6",
    name: "Organza Saree with Embroidery",
    brand: "Aura Luxe",
    description:
      "Delicate organza saree with hand-embroidered floral motifs and sequin work.",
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
    tags: ["organza", "embroidered", "party"],
    isNew: true,
  },
  {
    id: "p7",
    name: "Chanderi Silk Straight Suit",
    brand: "Aura Daily",
    description:
      "Elegant Chanderi silk straight kurta with matching dupatta, ideal for office and occasions.",
    category: "salwar-suits",
    images: ["/assets/generated/kurta-cotton.dim_600x800.jpg"],
    price: 4800,
    originalPrice: 6500,
    discount: 26,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Sage", "Dusty Rose"],
    material: "Chanderi Silk",
    stock: 22,
    rating: 4.2,
    reviewCount: 78,
    tags: ["chanderi", "office", "elegant"],
    isNew: true,
  },
  {
    id: "p8",
    name: "Designer Party Wear Gown",
    brand: "Aura Festive",
    description:
      "Floor-length embroidered gown with sequin detailing, perfect for cocktail parties and receptions.",
    category: "party-wear",
    images: ["/assets/generated/anarkali-suit.dim_600x800.jpg"],
    price: 9500,
    originalPrice: 13000,
    discount: 27,
    sizes: ["XS", "S", "M", "L"],
    colors: ["Midnight Blue", "Champagne"],
    material: "Net & Satin",
    stock: 9,
    rating: 4.5,
    reviewCount: 43,
    tags: ["party", "gown", "sequin"],
  },
  {
    id: "p9",
    name: "Tussar Silk Saree",
    brand: "Aura Luxe",
    description:
      "Natural tussar silk saree with tribal print and handwoven border for an earthy elegance.",
    category: "sarees",
    images: ["/assets/generated/saree-kanchipuram.dim_600x800.jpg"],
    price: 7200,
    originalPrice: 9500,
    discount: 24,
    sizes: ["Free Size"],
    colors: ["Terracotta", "Cream"],
    material: "Tussar Silk",
    stock: 14,
    rating: 4.3,
    reviewCount: 91,
    tags: ["tussar", "tribal", "natural"],
  },
  {
    id: "p10",
    name: "Floral Indo-Western Sharara",
    brand: "Aura Fusion",
    description:
      "Contemporary floral print sharara set with cape blouse — the ultimate fusion statement.",
    category: "ethnic-fusion",
    images: ["/assets/generated/kurta-cotton.dim_600x800.jpg"],
    price: 5600,
    originalPrice: 7800,
    discount: 28,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Coral", "Ivory"],
    material: "Crepe",
    stock: 20,
    rating: 4.6,
    reviewCount: 132,
    tags: ["fusion", "sharara", "contemporary"],
    isNew: true,
  },
  {
    id: "p11",
    name: "Jamdani Weave Saree",
    brand: "Aura Heritage",
    description:
      "GI-tagged Jamdani saree with fine muslin weave and traditional motifs — a UNESCO heritage piece.",
    category: "sarees",
    images: ["/assets/generated/saree-organza.dim_600x800.jpg"],
    price: 12500,
    originalPrice: 16000,
    discount: 22,
    sizes: ["Free Size"],
    colors: ["White", "Ivory"],
    material: "Muslin",
    stock: 7,
    rating: 4.8,
    reviewCount: 58,
    tags: ["jamdani", "heritage", "handwoven"],
    isFestiveOffer: true,
  },
  {
    id: "p12",
    name: "Dupattas",
    brand: "Aura Heritage",
    description: "Elegant dupatta with heritage-inspired detailing.",
    category: "salwar-suits",
    images: ["/assets/images/products/dupattas/duppatta-01.png"],
    price: 1899,
    originalPrice: 1899,
    discount: 0,
    sizes: ["Free Size"],
    colors: ["Fuchsia", "Royal Blue"],
    material: "Cotton Silk",
    stock: 11,
    rating: 4.4,
    reviewCount: 104,
    tags: ["dupatta", "heritage", "embroidered"],
  },
];

const CATEGORY_PILLS: { id: Category; label: string; emoji: string }[] = [
  { id: "sarees", label: "Sarees", emoji: "🥻" },
  { id: "kurta-sets", label: "Kurtas", emoji: "👗" },
  { id: "salwar-suits", label: "Salwar Suits", emoji: "✨" },
  { id: "lehengas", label: "Lehengas", emoji: "👰" },
  { id: "party-wear", label: "Party Wear", emoji: "🎉" },
  { id: "casual-dresses", label: "Casual", emoji: "🌸" },
];

const TRUST_BADGES = [
  { icon: Truck, title: "Free Shipping", desc: "On orders above ₹999" },
  {
    icon: RefreshCcw,
    title: "Easy Returns",
    desc: "7-day hassle-free returns",
  },
  { icon: Package, title: "COD Available", desc: "Cash on delivery pan-India" },
  {
    icon: ShieldCheck,
    title: "Authentic Products",
    desc: "100% genuine & verified",
  },
];

const FEATURED_PRODUCTS = SAMPLE_PRODUCTS.slice(0, 8);
const TRENDING_PRODUCTS = [...SAMPLE_PRODUCTS]
  .sort((a, b) => b.reviewCount - a.reviewCount)
  .slice(0, 6);

export function HomePage() {
  const { toggle: toggleWishlist, contains: isWishlisted } =
    useWishlistContext();
  const { addItem } = useCartContext();
  const navigate = useNavigate();
  const trendingRef = useRef<HTMLDivElement>(null);

  const handleAddToCart = (product: Product, size: string) => {
    addItem(product, size, product.colors[0] ?? "Default");
    void navigate({ to: "/checkout" });
  };

  return (
    <div>
      {/* ── Hero Banner ── */}
      <section
        className="-mx-4 sm:-mx-6 -mt-6 relative overflow-hidden min-h-[460px] md:min-h-[560px] flex items-end"
        data-ocid="hero-section"
      >
        <img
          src="/assets/generated/hero-ethnic-fashion.dim_1400x700.jpg"
          alt="Celebrate Every Occasion — Indian women's fashion"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
        <div className="relative z-10 px-6 sm:px-12 pb-12 pt-32 max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="bg-accent/90 text-accent-foreground mb-4 text-xs uppercase tracking-widest font-bold px-3 py-1">
              ✦ Festive Collection 2026
            </Badge>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-primary-foreground leading-tight mb-4">
              Celebrate
              <br />
              Every
              <br />
              Occasion.
            </h1>
            <p className="text-primary-foreground/85 text-base mb-7 font-body leading-relaxed max-w-sm">
              Premium Indian ethnic wear — handloomed silks, festive lehengas
              &amp; contemporary fusion for the modern Indian woman.
            </p>
            <div className="flex gap-3 flex-wrap">
              <Button
                asChild
                className="bg-primary-foreground text-primary font-bold hover:opacity-90 transition-smooth px-6 py-5"
              >
                <Link
                  to="/products"
                  search={{ ...EMPTY_SEARCH, category: "sarees" }}
                >
                  Browse Products
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-primary-foreground/70 text-primary-foreground hover:bg-primary-foreground/10 px-6 py-5"
              >
                <Link
                  to="/products"
                  search={{ ...EMPTY_SEARCH, isFestiveOffer: true }}
                >
                  Festive Picks <ArrowRight size={14} className="ml-1" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Categories Row ── */}
      <section className="py-8" data-ocid="categories-row">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl font-bold text-foreground">
            Shop by Category
          </h2>
          <Link
            to="/products"
            search={EMPTY_SEARCH}
            className="text-sm text-primary font-semibold flex items-center gap-1 hover:underline"
          >
            All Categories <ArrowRight size={13} />
          </Link>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide -mx-1 px-1">
          {CATEGORY_PILLS.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
            >
              <Link
                to="/products"
                search={{ ...EMPTY_SEARCH, category: cat.id }}
                className="flex flex-col items-center gap-1.5 shrink-0"
                data-ocid="category-pill"
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-secondary border-2 border-border flex items-center justify-center text-2xl sm:text-3xl hover:border-primary hover:bg-primary/5 transition-smooth shadow-sm">
                  {cat.emoji}
                </div>
                <span className="text-xs font-semibold text-foreground text-center leading-tight whitespace-nowrap">
                  {cat.label}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="py-4 pb-10" data-ocid="featured-products">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground">
              Featured Products
            </h2>
            <p className="text-muted-foreground text-sm mt-0.5">
              Handpicked by our style curators
            </p>
          </div>
          <Button
            asChild
            variant="ghost"
            className="text-primary font-semibold text-sm gap-1"
          >
            <Link to="/products" search={EMPTY_SEARCH}>
              View All <ArrowRight size={14} />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {FEATURED_PRODUCTS.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <ProductCard
                product={product}
                isWishlisted={isWishlisted(product.id)}
                onWishlistToggle={toggleWishlist}
                onAddToCart={handleAddToCart}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Trending This Week ── */}
      <section
        className="-mx-4 sm:-mx-6 px-4 sm:px-6 py-10 bg-muted/40"
        data-ocid="trending-section"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                Trending This Week
              </h2>
              <p className="text-muted-foreground text-sm mt-0.5">
                What everyone is loving right now
              </p>
            </div>
            <Button
              asChild
              variant="ghost"
              className="text-primary font-semibold text-sm gap-1 shrink-0"
            >
              <Link
                to="/products"
                search={{ ...EMPTY_SEARCH, sort: "popular" }}
              >
                See More <ArrowRight size={14} />
              </Link>
            </Button>
          </div>
          <div
            ref={trendingRef}
            className="flex gap-4 overflow-x-auto pb-3 scrollbar-hide snap-x snap-mandatory"
          >
            {TRENDING_PRODUCTS.map((product, i) => (
              <motion.div
                key={`trending-${product.id}`}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="snap-start shrink-0 w-[200px] sm:w-[220px]"
              >
                <ProductCard
                  product={product}
                  isWishlisted={isWishlisted(product.id)}
                  onWishlistToggle={toggleWishlist}
                  onAddToCart={handleAddToCart}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── New Arrivals Banner ── */}
      <section
        className="-mx-4 sm:-mx-6 px-4 sm:px-6 py-14 bg-primary"
        data-ocid="new-arrivals-banner"
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center sm:text-left"
          >
            <Badge className="bg-accent text-accent-foreground mb-3 text-xs uppercase tracking-widest font-bold px-3 py-1">
              Just Dropped
            </Badge>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground leading-tight mb-3">
              New Arrivals
              <br />
              <span className="text-accent">For the Season</span>
            </h2>
            <p className="text-primary-foreground/80 text-sm max-w-sm leading-relaxed">
              Fresh styles just landed — contemporary silhouettes meeting
              timeless craftsmanship. Be the first to discover our newest
              collection.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex gap-3 flex-wrap justify-center sm:justify-end"
          >
            <Button
              asChild
              className="bg-primary-foreground text-primary font-bold hover:opacity-90 transition-smooth px-8 py-5"
            >
              <Link to="/products" search={{ ...EMPTY_SEARCH, isNew: true }}>
                Shop New Arrivals <ArrowRight size={14} className="ml-1" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ── New Arrivals Products ── */}
      <section className="py-10" data-ocid="new-arrivals-products">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {SAMPLE_PRODUCTS.filter((p) => p.isNew).map((product, i) => (
            <motion.div
              key={`new-${product.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
            >
              <ProductCard
                product={product}
                isWishlisted={isWishlisted(product.id)}
                onWishlistToggle={toggleWishlist}
                onAddToCart={handleAddToCart}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Brand Trust Badges ── */}
      <section
        className="-mx-4 sm:-mx-6 px-4 sm:px-6 py-8 bg-card border-t border-b border-border"
        data-ocid="trust-badges"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_BADGES.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Icon size={18} className="text-primary" />
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-foreground">
                  {title}
                </h3>
                <p className="text-xs text-muted-foreground leading-snug mt-0.5">
                  {desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Spacer bottom ── */}
      <div className="pb-8" />
    </div>
  );
}
