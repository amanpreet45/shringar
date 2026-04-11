import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { cn } from "@/lib/utils";
import { CATEGORIES } from "@/types";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  cartCount?: number;
  wishlistCount?: number;
}

export function Header({ cartCount = 0, wishlistCount = 0 }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated, login, logout } = useAuth();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      void navigate({
        to: "/products",
        search: {
          q: searchQuery,
          category: undefined,
          isFestiveOffer: undefined,
          isNew: undefined,
          sort: undefined,
        },
      });
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <header
      className="sticky top-0 z-50 bg-card border-b border-border shadow-sm"
      data-ocid="header-nav"
    >
      {/* Top announcement strip */}
      <div className="bg-primary text-primary-foreground text-center text-xs py-1.5 px-4 font-body tracking-wide">
        Free shipping on orders above ₹999 · Use code{" "}
        <span className="font-bold">SIMRAN'S VASTRA10</span> for 10% off
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center h-16 gap-4">
          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden text-foreground"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Logo */}
          <Link
            to="/"
            className="flex-shrink-0 flex items-center gap-1.5"
            data-ocid="header-logo"
          >
            <span className="font-display text-2xl font-bold text-primary tracking-tight">
              Simran's Vastra
            </span>
            <span className="hidden sm:block text-accent text-xs font-body tracking-[0.2em] uppercase mt-0.5">
              ✦ Luxe
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            className="hidden md:flex items-center gap-6 ml-6 flex-1"
            data-ocid="header-desktop-nav"
          >
            <div
              className="relative group"
              onMouseEnter={() => setCategoriesOpen(true)}
              onMouseLeave={() => setCategoriesOpen(false)}
            >
              <button
                type="button"
                className="flex items-center gap-1 text-sm font-semibold text-foreground hover:text-primary transition-colors duration-200"
              >
                Categories <ChevronDown size={14} />
              </button>
              {categoriesOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-card border border-border rounded-xl shadow-lg py-2 z-50">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      to="/products"
                      search={{
                        category: cat.id,
                        q: undefined,
                        isFestiveOffer: undefined,
                        isNew: undefined,
                        sort: undefined,
                      }}
                      className="flex flex-col px-4 py-2.5 hover:bg-muted transition-colors duration-150"
                      onClick={() => setCategoriesOpen(false)}
                    >
                      <span className="text-sm font-semibold text-foreground">
                        {cat.label}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {cat.description}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link
              to="/products"
              search={{
                isFestiveOffer: true,
                category: undefined,
                q: undefined,
                isNew: undefined,
                sort: undefined,
              }}
              className="text-sm font-semibold text-accent hover:opacity-80 transition-colors duration-200"
            >
              Festive Offers
            </Link>
            <Link
              to="/products"
              search={{
                isNew: true,
                category: undefined,
                q: undefined,
                isFestiveOffer: undefined,
                sort: undefined,
              }}
              className="text-sm font-semibold text-foreground hover:text-primary transition-colors duration-200"
            >
              New Arrivals
            </Link>
          </nav>

          {/* Desktop search bar */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-xs relative"
          >
            <Input
              placeholder="Search sarees, kurtas..."
              className="pl-9 bg-background border-input text-sm h-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-ocid="header-search-input"
            />
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
          </form>

          {/* Right icons */}
          <div className="flex items-center gap-1 ml-auto md:ml-0">
            {/* Mobile search toggle */}
            <button
              type="button"
              className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
              onClick={() => setSearchOpen((o) => !o)}
              aria-label="Search"
              data-ocid="header-search-toggle"
            >
              <Search size={20} />
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative p-2 text-foreground hover:text-primary transition-colors"
              data-ocid="header-wishlist"
            >
              <Heart size={20} />
              {wishlistCount > 0 && (
                <Badge className="absolute -top-0.5 -right-0.5 h-4 w-4 p-0 flex items-center justify-center bg-accent text-accent-foreground text-[10px]">
                  {wishlistCount}
                </Badge>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2 text-foreground hover:text-primary transition-colors"
              data-ocid="header-cart"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <Badge className="absolute -top-0.5 -right-0.5 h-4 w-4 p-0 flex items-center justify-center bg-primary text-primary-foreground text-[10px]">
                  {cartCount}
                </Badge>
              )}
            </Link>

            {/* Account */}
            {isAuthenticated ? (
              <div className="flex items-center gap-1">
                <Link
                  to="/profile"
                  className="p-2 text-foreground hover:text-primary transition-colors"
                  data-ocid="header-profile"
                >
                  <User size={20} />
                </Link>
              </div>
            ) : (
              <Button
                variant="outline"
                size="sm"
                className="hidden sm:flex items-center gap-1.5 h-8 text-xs border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                onClick={login}
                data-ocid="header-login-btn"
              >
                <User size={14} /> Login
              </Button>
            )}
          </div>
        </div>

        {/* Mobile search bar */}
        {searchOpen && (
          <form onSubmit={handleSearch} className="md:hidden pb-3 relative">
            <Input
              placeholder="Search sarees, kurtas, lehengas..."
              className="pl-9 bg-background border-input text-sm h-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              data-ocid="header-mobile-search-input"
            />
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
          </form>
        )}
      </div>

      {/* Mobile nav menu */}
      {mobileOpen && (
        <div
          className="md:hidden bg-card border-t border-border"
          data-ocid="header-mobile-menu"
        >
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to="/products"
                search={{
                  category: cat.id,
                  q: undefined,
                  isFestiveOffer: undefined,
                  isNew: undefined,
                  sort: undefined,
                }}
                className="flex justify-between items-center py-2.5 border-b border-border last:border-0"
                onClick={() => setMobileOpen(false)}
              >
                <span className="text-sm font-semibold text-foreground">
                  {cat.label}
                </span>
                <span className="text-xs text-muted-foreground">
                  {cat.description}
                </span>
              </Link>
            ))}
            <div className="pt-2 flex gap-2">
              {isAuthenticated ? (
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={logout}
                >
                  Sign Out
                </Button>
              ) : (
                <Button
                  size="sm"
                  className="flex-1 bg-primary text-primary-foreground"
                  onClick={() => {
                    login();
                    setMobileOpen(false);
                  }}
                  data-ocid="header-mobile-login-btn"
                >
                  Login / Sign Up
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
