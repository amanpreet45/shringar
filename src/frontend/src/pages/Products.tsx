import { useCartContext, useWishlistContext } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { CATEGORIES } from "@/types";
import type { Category, Product } from "@/types";
import { useSearch } from "@tanstack/react-router";
import { Filter, SlidersHorizontal, Star, X } from "lucide-react";
import { useMemo, useState } from "react";

// ─── Sample data ─────────────────────────────────────────────────────────────

const ALL_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Handloom Kanchipuram Silk Saree",
    brand: "Simran's Vastra Luxe",
    description: "Pure silk saree with zari border",
    category: "sarees",
    images: ["/assets/generated/saree-kanchipuram.dim_600x800.jpg"],
    price: 18500,
    originalPrice: 24000,
    discount: 23,
    sizes: ["Free Size"],
    colors: ["Burgundy", "Navy", "Green"],
    material: "Pure Silk",
    stock: 12,
    rating: 4.7,
    reviewCount: 142,
    tags: ["silk", "kanchipuram", "wedding"],
    isFestiveOffer: true,
  },
  {
    id: "p2",
    name: "Embellished Anarkali Suit",
    brand: "Simran's Vastra Luxe",
    description: "Heavy embroidered georgette suit",
    category: "salwar-suits",
    images: ["/assets/generated/anarkali-suit.dim_600x800.jpg"],
    price: 15800,
    originalPrice: 22000,
    discount: 28,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Maroon", "Teal"],
    material: "Georgette",
    stock: 8,
    rating: 4.5,
    reviewCount: 89,
    tags: ["anarkali", "embroidered"],
  },
  {
    id: "p3",
    name: "Banarasi Silk Bridal Lehenga",
    brand: "Simran's Vastra Luxe",
    description: "Opulent bridal lehenga with dupatta",
    category: "lehengas",
    images: ["/assets/generated/lehenga-banarasi.dim_600x800.jpg"],
    price: 45000,
    originalPrice: 58000,
    discount: 22,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Red", "Crimson"],
    material: "Banarasi Silk",
    stock: 5,
    rating: 4.9,
    reviewCount: 67,
    tags: ["bridal", "silk", "wedding"],
    isFestiveOffer: true,
  },
  {
    id: "p4",
    name: "Printed Cotton Kurta Set",
    brand: "Simran's Vastra Daily",
    description: "Breezy block-print kurta with palazoo",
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
    tags: ["casual", "cotton", "daily-wear"],
    isNew: true,
  },
  {
    id: "p5",
    name: "Velvet Mirror Work Lehenga",
    brand: "Simran's Vastra Luxe",
    description: "Festive velvet with hand-set mirrors",
    category: "lehengas",
    images: ["/assets/generated/lehenga-velvet.dim_600x800.jpg"],
    price: 28000,
    originalPrice: 35000,
    discount: 20,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Teal", "Purple"],
    material: "Velvet",
    stock: 6,
    rating: 4.6,
    reviewCount: 54,
    tags: ["velvet", "festive"],
    isFestiveOffer: true,
  },
  {
    id: "p6",
    name: "Organza Saree with Embroidery",
    brand: "Simran's Vastra Luxe",
    description: "Delicate organza with zardosi work",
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
    tags: ["organza", "party-wear"],
    isNew: true,
  },
  {
    id: "p7",
    name: "Chikankari Kurta Set",
    brand: "Simran's Vastra Daily",
    description: "Authentic Lucknowi chikankari work",
    category: "kurta-sets",
    images: ["/assets/generated/kurta-cotton.dim_600x800.jpg"],
    price: 4200,
    originalPrice: 5500,
    discount: 24,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["White", "Pastel Pink"],
    material: "Cotton",
    stock: 30,
    rating: 4.6,
    reviewCount: 87,
    tags: ["chikankari", "lucknow"],
    isNew: true,
  },
  {
    id: "p8",
    name: "Designer Party Wear Gown",
    brand: "Simran's Vastra Eve",
    description: "Floor-length net gown with sequin work",
    category: "party-wear",
    images: ["/assets/generated/lehenga-velvet.dim_600x800.jpg"],
    price: 12000,
    originalPrice: 16000,
    discount: 25,
    sizes: ["S", "M", "L"],
    colors: ["Black", "Navy"],
    material: "Net",
    stock: 10,
    rating: 4.3,
    reviewCount: 44,
    tags: ["gown", "party", "sequin"],
  },
  {
    id: "p9",
    name: "Chanderi Silk Salwar Suit",
    brand: "Simran's Vastra Daily",
    description: "Lightweight chanderi with delicate prints",
    category: "salwar-suits",
    images: ["/assets/generated/anarkali-suit.dim_600x800.jpg"],
    price: 5500,
    originalPrice: 7200,
    discount: 24,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Mint", "Powder Blue"],
    material: "Chanderi Silk",
    stock: 22,
    rating: 4.2,
    reviewCount: 73,
    tags: ["chanderi", "summer"],
    isNew: true,
  },
  {
    id: "p10",
    name: "Indo-Western Dhoti Pant Set",
    brand: "Simran's Vastra Fusion",
    description: "Contemporary fusion with ethnic flair",
    category: "ethnic-fusion",
    images: ["/assets/generated/kurta-cotton.dim_600x800.jpg"],
    price: 6800,
    originalPrice: 9000,
    discount: 24,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Rust", "Emerald"],
    material: "Crepe",
    stock: 15,
    rating: 4.4,
    reviewCount: 38,
    tags: ["fusion", "indo-western", "contemporary"],
    isNew: true,
  },
  {
    id: "p11",
    name: "Floral Casual Kurti with Palazzo",
    brand: "Simran's Vastra Daily",
    description: "Easy breezy floral day-wear set",
    category: "casual-dresses",
    images: ["/assets/generated/kurta-cotton.dim_600x800.jpg"],
    price: 1899,
    originalPrice: 2799,
    discount: 32,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Yellow", "Pink", "Blue"],
    material: "Rayon",
    stock: 60,
    rating: 4.1,
    reviewCount: 318,
    tags: ["casual", "floral", "everyday"],
  },
  {
    id: "p12",
    name: "Royal Sherwani-Inspired Kurta Set",
    brand: "Simran's Vastra Luxe",
    description: "Regal embroidered festive kurta set",
    category: "kurta-sets",
    images: ["/assets/generated/anarkali-suit.dim_600x800.jpg"],
    price: 9500,
    originalPrice: 13000,
    discount: 27,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Ivory", "Gold"],
    material: "Brocade",
    stock: 9,
    rating: 4.8,
    reviewCount: 29,
    tags: ["festive", "embroidered", "premium"],
    isFestiveOffer: true,
  },
];

// ─── Filter Types ─────────────────────────────────────────────────────────────

interface FilterState {
  category: Category | "all";
  priceRange: [number, number];
  sizes: string[];
  colors: string[];
  minRating: number;
}

const EMPTY_FILTERS: FilterState = {
  category: "all",
  priceRange: [0, 60000],
  sizes: [],
  colors: [],
  minRating: 0,
};

const ALL_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "Free Size"];
const ALL_COLORS = [
  { name: "Burgundy", hex: "#800020" },
  { name: "Red", hex: "#C0392B" },
  { name: "Maroon", hex: "#800000" },
  { name: "Navy", hex: "#1A3A5C" },
  { name: "Teal", hex: "#2C7873" },
  { name: "Indigo", hex: "#4B0082" },
  { name: "Peach", hex: "#FFCBA4" },
  { name: "White", hex: "#F5F5F0" },
  { name: "Black", hex: "#1A1A1A" },
  { name: "Gold", hex: "#D4AF37" },
  { name: "Ivory", hex: "#FFFFF0" },
  { name: "Mint", hex: "#AAF0D1" },
];

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "popularity", label: "Popularity" },
  { value: "rating", label: "Top Rated" },
];

function formatINR(n: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

// ─── Sidebar Filter Panel ─────────────────────────────────────────────────────

interface FilterPanelProps {
  filters: FilterState;
  onFilterChange: (f: FilterState) => void;
}

function FilterPanel({ filters, onFilterChange }: FilterPanelProps) {
  const set = <K extends keyof FilterState>(key: K, val: FilterState[K]) =>
    onFilterChange({ ...filters, [key]: val });

  const toggleSize = (size: string) => {
    const has = filters.sizes.includes(size);
    set(
      "sizes",
      has ? filters.sizes.filter((s) => s !== size) : [...filters.sizes, size],
    );
  };

  const toggleColor = (color: string) => {
    const has = filters.colors.includes(color);
    set(
      "colors",
      has
        ? filters.colors.filter((c) => c !== color)
        : [...filters.colors, color],
    );
  };

  return (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h4 className="font-display text-xs font-bold uppercase tracking-widest text-foreground mb-3">
          Category
        </h4>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => set("category", "all")}
            className={cn(
              "w-full text-left text-sm px-3 py-1.5 rounded-lg transition-colors duration-150",
              filters.category === "all"
                ? "bg-primary text-primary-foreground font-semibold"
                : "text-muted-foreground hover:bg-muted",
            )}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat.id}
              onClick={() => set("category", cat.id)}
              className={cn(
                "w-full text-left text-sm px-3 py-1.5 rounded-lg transition-colors duration-150",
                filters.category === cat.id
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:bg-muted",
              )}
              data-ocid="products-category-filter"
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="font-display text-xs font-bold uppercase tracking-widest text-foreground mb-3">
          Price Range
        </h4>
        <Slider
          min={0}
          max={60000}
          step={500}
          value={[filters.priceRange[0], filters.priceRange[1]]}
          onValueChange={(val) =>
            set("priceRange", [val[0], val[1]] as [number, number])
          }
          className="mb-2"
          data-ocid="products-price-slider"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>{formatINR(filters.priceRange[0])}</span>
          <span>{formatINR(filters.priceRange[1])}</span>
        </div>
      </div>

      {/* Sizes */}
      <div>
        <h4 className="font-display text-xs font-bold uppercase tracking-widest text-foreground mb-3">
          Size
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {ALL_SIZES.map((size) => (
            <button
              type="button"
              key={size}
              onClick={() => toggleSize(size)}
              className={cn(
                "text-xs border rounded px-2.5 py-1 transition-colors duration-150 font-medium",
                filters.sizes.includes(size)
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-muted-foreground hover:border-primary hover:text-primary",
              )}
              data-ocid="products-size-filter"
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div>
        <h4 className="font-display text-xs font-bold uppercase tracking-widest text-foreground mb-3">
          Color
        </h4>
        <div className="flex flex-wrap gap-2">
          {ALL_COLORS.map((color) => (
            <button
              type="button"
              key={color.name}
              onClick={() => toggleColor(color.name)}
              title={color.name}
              className={cn(
                "w-7 h-7 rounded-full border-2 transition-all duration-150",
                filters.colors.includes(color.name)
                  ? "border-primary scale-110 shadow-md"
                  : "border-transparent hover:border-border",
              )}
              style={{ backgroundColor: color.hex }}
              aria-label={`Filter by ${color.name}`}
              data-ocid="products-color-filter"
            />
          ))}
        </div>
      </div>

      {/* Minimum Rating */}
      <div>
        <h4 className="font-display text-xs font-bold uppercase tracking-widest text-foreground mb-3">
          Minimum Rating
        </h4>
        <div className="space-y-1.5">
          {[4, 3, 2, 0].map((rating) => {
            const checkboxId = `rating-filter-${rating}`;
            return (
              <div
                key={rating}
                className="flex items-center gap-2 cursor-pointer group"
                data-ocid="products-rating-filter"
              >
                <Checkbox
                  id={checkboxId}
                  checked={filters.minRating === rating}
                  onCheckedChange={() => set("minRating", rating)}
                  className="border-border"
                />
                <Label
                  htmlFor={checkboxId}
                  className="cursor-pointer flex items-center gap-1 text-sm text-muted-foreground group-hover:text-foreground transition-colors"
                >
                  {rating === 0 ? (
                    "All Ratings"
                  ) : (
                    <>
                      {rating}
                      <Star size={11} className="text-accent fill-accent" />
                      {" & above"}
                    </>
                  )}
                </Label>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Active Filter Chips ──────────────────────────────────────────────────────

interface ActiveChipsProps {
  filters: FilterState;
  searchQuery?: string;
  onFilterChange: (f: FilterState) => void;
  onClearAll: () => void;
}

function ActiveChips({
  filters,
  searchQuery,
  onFilterChange,
  onClearAll,
}: ActiveChipsProps) {
  const chips: { label: string; onRemove: () => void }[] = [];

  if (filters.category !== "all") {
    const label =
      CATEGORIES.find((c) => c.id === filters.category)?.label ??
      filters.category;
    chips.push({
      label,
      onRemove: () => onFilterChange({ ...filters, category: "all" }),
    });
  }
  if (filters.priceRange[0] > 0 || filters.priceRange[1] < 60000) {
    chips.push({
      label: `${formatINR(filters.priceRange[0])} – ${formatINR(filters.priceRange[1])}`,
      onRemove: () => onFilterChange({ ...filters, priceRange: [0, 60000] }),
    });
  }
  for (const size of filters.sizes) {
    chips.push({
      label: size,
      onRemove: () =>
        onFilterChange({
          ...filters,
          sizes: filters.sizes.filter((s) => s !== size),
        }),
    });
  }
  for (const color of filters.colors) {
    chips.push({
      label: color,
      onRemove: () =>
        onFilterChange({
          ...filters,
          colors: filters.colors.filter((c) => c !== color),
        }),
    });
  }
  if (filters.minRating > 0) {
    chips.push({
      label: `${filters.minRating}★ & above`,
      onRemove: () => onFilterChange({ ...filters, minRating: 0 }),
    });
  }

  if (chips.length === 0 && !searchQuery) return null;

  return (
    <div
      className="flex flex-wrap gap-2 mb-4"
      data-ocid="products-active-filters"
    >
      {searchQuery && (
        <Badge className="bg-primary/10 text-primary border border-primary/20 gap-1 text-xs">
          Search: "{searchQuery}"
        </Badge>
      )}
      {chips.map((chip) => (
        <Badge
          key={chip.label}
          className="bg-muted text-foreground border border-border gap-1 cursor-pointer text-xs hover:bg-destructive/10 hover:text-destructive hover:border-destructive/20 transition-colors"
          onClick={chip.onRemove}
          data-ocid="products-filter-chip"
        >
          {chip.label}
          <X size={10} />
        </Badge>
      ))}
      {chips.length > 1 && (
        <button
          type="button"
          onClick={onClearAll}
          className="text-xs text-muted-foreground hover:text-destructive transition-colors underline underline-offset-2"
          data-ocid="products-clear-all-filters"
        >
          Clear all
        </button>
      )}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export function ProductsPage() {
  const search = useSearch({ from: "/products" });
  const [sortBy, setSortBy] = useState("newest");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const { toggle: toggleWishlist, contains: isWishlisted } =
    useWishlistContext();
  const { addItem } = useCartContext();

  const handleAddToCart = (product: Product, size: string) => {
    addItem(product, size, product.colors[0] ?? "Default");
  };

  const [filters, setFilters] = useState<FilterState>(() => ({
    ...EMPTY_FILTERS,
    category: (search.category as Category) ?? "all",
  }));

  const handleClearAll = () =>
    setFilters({ ...EMPTY_FILTERS, category: "all" });

  const filtered = useMemo(() => {
    return ALL_PRODUCTS.filter((p) => {
      if (search.q) {
        const q = search.q.toLowerCase();
        if (
          !p.name.toLowerCase().includes(q) &&
          !p.brand.toLowerCase().includes(q) &&
          !p.tags.some((t) => t.toLowerCase().includes(q))
        )
          return false;
      }
      if (search.isFestiveOffer && !p.isFestiveOffer) return false;
      if (search.isNew && !p.isNew) return false;
      if (filters.category !== "all" && p.category !== filters.category)
        return false;
      if (p.price < filters.priceRange[0] || p.price > filters.priceRange[1])
        return false;
      if (
        filters.sizes.length > 0 &&
        !filters.sizes.some((s) => p.sizes.includes(s))
      )
        return false;
      if (
        filters.colors.length > 0 &&
        !filters.colors.some((c) => p.colors.includes(c))
      )
        return false;
      if (filters.minRating > 0 && p.rating < filters.minRating) return false;
      return true;
    });
  }, [search, filters]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "popularity") return b.reviewCount - a.reviewCount;
      // newest: isNew first, then by reviewCount desc as proxy
      return (
        (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || b.reviewCount - a.reviewCount
      );
    });
  }, [filtered, sortBy]);

  const headingLabel = search.q
    ? `Results for "${search.q}"`
    : filters.category !== "all"
      ? (CATEGORIES.find((c) => c.id === filters.category)?.label ??
        "All Dresses")
      : "All Dresses";

  const hasActiveFilters =
    filters.category !== "all" ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < 60000 ||
    filters.sizes.length > 0 ||
    filters.colors.length > 0 ||
    filters.minRating > 0;

  return (
    <div className="flex gap-6 items-start">
      {/* ── Desktop sidebar ── */}
      <aside
        className="hidden lg:block w-56 flex-shrink-0"
        data-ocid="products-sidebar"
      >
        <div className="bg-card border border-border rounded-xl p-4 sticky top-24">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-widest text-foreground">
              Filters
            </h3>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearAll}
                className="text-xs text-primary hover:underline"
              >
                Reset
              </button>
            )}
          </div>
          <FilterPanel filters={filters} onFilterChange={setFilters} />
        </div>
      </aside>

      {/* ── Main content ── */}
      <div className="flex-1 min-w-0">
        {/* Top bar */}
        <div
          className="flex items-start justify-between mb-3 gap-3 flex-wrap"
          data-ocid="products-header"
        >
          <div>
            <h1 className="font-display text-xl font-bold text-foreground leading-tight">
              {headingLabel}
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Showing {sorted.length} of {ALL_PRODUCTS.length} dresses
            </p>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Mobile filter button */}
            <Sheet open={mobileFilterOpen} onOpenChange={setMobileFilterOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="lg:hidden gap-1.5 h-8 text-xs"
                  data-ocid="products-mobile-filter-btn"
                >
                  <Filter size={13} />
                  Filters
                  {hasActiveFilters && (
                    <span className="ml-0.5 w-4 h-4 rounded-full bg-primary text-primary-foreground text-[9px] font-bold flex items-center justify-center">
                      {
                        [
                          filters.category !== "all",
                          filters.priceRange[0] > 0 ||
                            filters.priceRange[1] < 60000,
                          filters.sizes.length > 0,
                          filters.colors.length > 0,
                          filters.minRating > 0,
                        ].filter(Boolean).length
                      }
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="w-72 overflow-y-auto bg-card"
              >
                <SheetHeader className="mb-5">
                  <SheetTitle className="font-display text-base">
                    Filters
                  </SheetTitle>
                </SheetHeader>
                <FilterPanel filters={filters} onFilterChange={setFilters} />
                <div className="mt-6 flex gap-2">
                  {hasActiveFilters && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={handleClearAll}
                    >
                      Reset All
                    </Button>
                  )}
                  <Button
                    size="sm"
                    className="flex-1 bg-primary text-primary-foreground"
                    onClick={() => setMobileFilterOpen(false)}
                  >
                    See {sorted.length} Results
                  </Button>
                </div>
              </SheetContent>
            </Sheet>

            {/* Mobile horizontal category pills */}
            <div className="flex gap-1.5 overflow-x-auto lg:hidden max-w-[200px] sm:max-w-none pb-0.5 scrollbar-none">
              {CATEGORIES.slice(0, 5).map((cat) => (
                <Badge
                  key={cat.id}
                  onClick={() =>
                    setFilters((prev) => ({
                      ...prev,
                      category: prev.category === cat.id ? "all" : cat.id,
                    }))
                  }
                  className={cn(
                    "cursor-pointer whitespace-nowrap text-xs py-1 px-2.5 transition-colors",
                    filters.category === cat.id
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-muted text-muted-foreground hover:bg-secondary border-border",
                  )}
                  data-ocid="products-mobile-category-filter"
                >
                  {cat.label}
                </Badge>
              ))}
            </div>

            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger
                className="w-40 h-8 text-xs flex-shrink-0"
                data-ocid="products-sort-select"
              >
                <SlidersHorizontal size={12} className="mr-1 flex-shrink-0" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SORT_OPTIONS.map((opt) => (
                  <SelectItem
                    key={opt.value}
                    value={opt.value}
                    className="text-sm"
                  >
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Active filter chips */}
        <ActiveChips
          filters={filters}
          searchQuery={search.q}
          onFilterChange={setFilters}
          onClearAll={handleClearAll}
        />

        {/* Festive / New badges from URL params */}
        {(search.isFestiveOffer || search.isNew) && (
          <div className="flex gap-2 mb-4">
            {search.isFestiveOffer && (
              <Badge className="bg-accent/20 text-accent-foreground border border-accent/30 gap-1 text-xs">
                Festive Offers Only
              </Badge>
            )}
            {search.isNew && (
              <Badge className="bg-primary/10 text-primary border border-primary/20 gap-1 text-xs">
                New Arrivals Only
              </Badge>
            )}
          </div>
        )}

        {/* Product grid or empty state */}
        {sorted.length === 0 ? (
          <div
            className="text-center py-20 bg-muted/30 rounded-2xl border border-dashed border-border"
            data-ocid="products-empty-state"
          >
            <div className="text-5xl mb-4 opacity-60">🪷</div>
            <h3 className="font-display text-lg font-bold text-foreground mb-1">
              No dresses found
            </h3>
            <p className="text-muted-foreground text-sm max-w-xs mx-auto">
              Try adjusting your filters or search term — our collection has
              something for every occasion.
            </p>
            <Button
              variant="outline"
              className="mt-5 border-primary text-primary hover:bg-primary/5"
              onClick={handleClearAll}
              data-ocid="products-empty-state-cta"
            >
              Clear All Filters
            </Button>
          </div>
        ) : (
          <div
            className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4"
            data-ocid="products-grid"
          >
            {sorted.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={isWishlisted(product.id)}
                onWishlistToggle={toggleWishlist}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
