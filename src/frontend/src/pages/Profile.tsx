import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/hooks/useAuth";
import type { ShippingAddress } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ChevronRight,
  Edit2,
  Heart,
  LogOut,
  MapPin,
  Package,
  Save,
  User,
} from "lucide-react";
import { useState } from "react";

const SAVED_ADDRESSES: ShippingAddress[] = [
  {
    fullName: "Priya Sharma",
    phone: "98765 43210",
    addressLine1: "Flat 4B, Sunflower Apts, Andheri West",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400053",
  },
  {
    fullName: "Priya Sharma",
    phone: "98765 43210",
    addressLine1: "C/o Rajesh Sharma, 12 MG Road",
    addressLine2: "Near City Mall",
    city: "Pune",
    state: "Maharashtra",
    pincode: "411001",
  },
];

interface ProfileForm {
  name: string;
  email: string;
  phone: string;
}

const MENU_ITEMS = [
  {
    icon: <Package size={18} />,
    label: "My Orders",
    desc: "Track, return or buy again",
    to: "/orders" as const,
  },
  {
    icon: <Heart size={18} />,
    label: "My Wishlist",
    desc: "Saved items you love",
    to: "/wishlist" as const,
  },
];

export function ProfilePage() {
  const { isAuthenticated, principal, login, logout, isLoading } = useAuth();
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState<ProfileForm>({
    name: "Priya Sharma",
    email: "priya.sharma@example.com",
    phone: "98765 43210",
  });
  const [draft, setDraft] = useState<ProfileForm>({ ...form });

  if (!isAuthenticated) {
    return (
      <div
        className="flex flex-col items-center justify-center py-24 gap-5 max-w-sm mx-auto text-center"
        data-ocid="profile-not-authenticated"
      >
        <div className="w-20 h-20 rounded-full bg-primary/8 flex items-center justify-center">
          <User size={36} className="text-primary/40" strokeWidth={1.5} />
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-foreground">
            Sign in to your account
          </h2>
          <p className="text-muted-foreground text-sm mt-2">
            Access your orders, wishlist, saved addresses, and more.
          </p>
        </div>

        <Button
          className="bg-primary text-primary-foreground w-full h-11 font-semibold gap-2 mt-1"
          onClick={login}
          disabled={isLoading}
          data-ocid="profile-login-btn"
        >
          <User size={16} />
          {isLoading ? "Signing in…" : "Login with Internet Identity"}
        </Button>

        {/* Quick links preview */}
        <div className="w-full bg-muted/40 border border-border rounded-xl p-4 text-left space-y-2">
          <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-3">
            After signing in, you can
          </p>
          {[
            "Track your orders",
            "Save items to wishlist",
            "Manage delivery addresses",
            "View your purchase history",
          ].map((item) => (
            <p key={item} className="text-sm text-foreground flex gap-2">
              <span className="text-primary">✓</span> {item}
            </p>
          ))}
        </div>
      </div>
    );
  }

  const handleEditToggle = () => {
    if (editing) {
      // Cancel
      setDraft({ ...form });
      setEditing(false);
    } else {
      setDraft({ ...form });
      setEditing(true);
    }
  };

  const handleSave = () => {
    setForm({ ...draft });
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-2xl space-y-5" data-ocid="profile-page">
      {/* Profile header */}
      <div className="bg-card border border-border rounded-xl p-5 flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center flex-shrink-0">
          <User size={28} className="text-primary" />
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-xl font-bold text-foreground">
            {form.name}
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">{form.email}</p>
          {principal && (
            <p className="text-[11px] font-mono text-muted-foreground/70 mt-0.5 truncate">
              {principal.slice(0, 18)}…{principal.slice(-6)}
            </p>
          )}
        </div>
      </div>

      {/* Editable profile form */}
      <div
        className="bg-card border border-border rounded-xl overflow-hidden"
        data-ocid="profile-edit-form"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h2 className="font-display text-sm font-bold text-foreground">
            Personal Information
          </h2>
          <Button
            variant="ghost"
            size="sm"
            className="gap-1.5 text-primary hover:bg-primary/8 h-8"
            onClick={handleEditToggle}
            data-ocid="profile-edit-toggle-btn"
          >
            {editing ? (
              <>Cancel</>
            ) : (
              <>
                <Edit2 size={13} /> Edit
              </>
            )}
          </Button>
        </div>

        <div className="p-5 space-y-4">
          {editing ? (
            <>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="profile-name"
                    className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
                  >
                    Full Name
                  </Label>
                  <Input
                    id="profile-name"
                    value={draft.name}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, name: e.target.value }))
                    }
                    className="h-9"
                    data-ocid="profile-name-input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="profile-phone"
                    className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
                  >
                    Phone Number
                  </Label>
                  <Input
                    id="profile-phone"
                    value={draft.phone}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, phone: e.target.value }))
                    }
                    className="h-9"
                    type="tel"
                    data-ocid="profile-phone-input"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label
                  htmlFor="profile-email"
                  className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
                >
                  Email Address
                </Label>
                <Input
                  id="profile-email"
                  value={draft.email}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, email: e.target.value }))
                  }
                  className="h-9"
                  type="email"
                  data-ocid="profile-email-input"
                />
              </div>
              <Button
                className="bg-primary text-primary-foreground gap-2 h-9"
                onClick={handleSave}
                data-ocid="profile-save-btn"
              >
                <Save size={14} /> Save Changes
              </Button>
            </>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { label: "Full Name", value: form.name },
                { label: "Phone Number", value: form.phone },
                { label: "Email Address", value: form.email, colSpan: true },
              ].map((field) => (
                <div
                  key={field.label}
                  className={field.colSpan ? "sm:col-span-2" : ""}
                >
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">
                    {field.label}
                  </p>
                  <p className="text-sm font-medium text-foreground">
                    {field.value}
                  </p>
                </div>
              ))}
              {saved && (
                <p className="sm:col-span-2 text-xs text-emerald-700 font-medium">
                  ✓ Profile updated successfully
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Quick account actions */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h2 className="font-display text-sm font-bold text-foreground">
            Account
          </h2>
        </div>
        {MENU_ITEMS.map((item, i) => (
          <div key={item.label}>
            <Link
              to={item.to}
              className="flex items-center gap-4 px-5 py-4 hover:bg-muted/40 transition-colors group"
              data-ocid={`profile-menu-${item.label.toLowerCase().replace(/\s/g, "-")}`}
            >
              <span className="text-primary flex-shrink-0">{item.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground">
                  {item.label}
                </p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <ChevronRight
                size={16}
                className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0"
              />
            </Link>
            {i < MENU_ITEMS.length - 1 && <Separator />}
          </div>
        ))}
      </div>

      {/* Saved addresses */}
      <div
        className="bg-card border border-border rounded-xl overflow-hidden"
        data-ocid="profile-saved-addresses"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h2 className="font-display text-sm font-bold text-foreground flex items-center gap-2">
            <MapPin size={15} className="text-primary" /> Saved Addresses
          </h2>
          <span className="text-xs text-muted-foreground">
            {SAVED_ADDRESSES.length} addresses
          </span>
        </div>
        <div className="p-5 space-y-3">
          {SAVED_ADDRESSES.map((addr) => (
            <div
              key={`${addr.pincode}-${addr.addressLine1}`}
              className="bg-muted/30 border border-border rounded-lg p-3"
              data-ocid="profile-address-card"
            >
              <p className="text-sm font-semibold text-foreground">
                {addr.fullName}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {addr.addressLine1}
                {addr.addressLine2 ? `, ${addr.addressLine2}` : ""}
              </p>
              <p className="text-xs text-muted-foreground">
                {addr.city}, {addr.state} – {addr.pincode}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                📞 {addr.phone}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Sign out */}
      <Button
        variant="outline"
        className="w-full h-10 border-destructive/40 text-destructive hover:bg-destructive hover:text-destructive-foreground gap-2 transition-smooth"
        onClick={logout}
        data-ocid="profile-logout-btn"
      >
        <LogOut size={15} /> Sign Out
      </Button>
    </div>
  );
}
