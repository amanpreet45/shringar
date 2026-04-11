import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";

const EMPTY_SEARCH = {
  q: undefined,
  isFestiveOffer: undefined,
  isNew: undefined,
  sort: undefined,
} as const;

const categoryLinks = [
  {
    label: "Sarees",
    to: "/products" as const,
    search: { ...EMPTY_SEARCH, category: "sarees" },
  },
  {
    label: "Kurta Sets",
    to: "/products" as const,
    search: { ...EMPTY_SEARCH, category: "kurta-sets" },
  },
  {
    label: "Lehengas",
    to: "/products" as const,
    search: { ...EMPTY_SEARCH, category: "lehengas" },
  },
  {
    label: "Salwar Suits",
    to: "/products" as const,
    search: { ...EMPTY_SEARCH, category: "salwar-suits" },
  },
  {
    label: "Party Wear",
    to: "/products" as const,
    search: { ...EMPTY_SEARCH, category: "party-wear" },
  },
  {
    label: "Ethnic Fusion",
    to: "/products" as const,
    search: { ...EMPTY_SEARCH, category: "ethnic-fusion" },
  },
];

const companyLinks = [
  { label: "About Us", to: "/" },
  { label: "Careers", to: "/" },
  { label: "Press", to: "/" },
  { label: "Contact Us", to: "/" },
];

const supportLinks = [
  { label: "Orders & Returns", to: "/orders" },
  { label: "Size Guide", to: "/" },
  { label: "Shipping Policy", to: "/" },
  { label: "Privacy Policy", to: "/" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";

  return (
    <footer
      className="bg-card border-t border-border mt-auto"
      data-ocid="footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="font-display text-2xl font-bold text-primary">
              Simran's Vastra
            </div>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Celebrating the timeless elegance of Indian fashion. Curated
              ethnic wear for the modern Indian woman.
            </p>
            <div className="flex items-center gap-1 mt-4 text-accent">
              <Heart size={14} fill="currentColor" />
              <span className="text-xs text-muted-foreground">
                Made with love for Indian women
              </span>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-display text-sm font-bold text-foreground uppercase tracking-wider mb-3">
              Shop
            </h4>
            <ul className="space-y-2">
              {categoryLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    search={link.search}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-display text-sm font-bold text-foreground uppercase tracking-wider mb-3">
              Help
            </h4>
            <ul className="space-y-2">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display text-sm font-bold text-foreground uppercase tracking-wider mb-3">
              Company
            </h4>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-muted-foreground">
            © {year} Simran's Vastra. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
