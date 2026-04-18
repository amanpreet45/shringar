import { useCartContext } from "@/components/Layout";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/hooks/useAuth";
import { saveOrderForUser } from "@/lib/orders";
import type { PaymentMethod, ShippingAddress } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  CheckCircle2,
  ChevronRight,
  CreditCard,
  MapPin,
  Package,
  ShoppingBag,
    Smartphone,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

type Step = 1 | 2 | 3;

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

function generateOrderId() {
  const suffix = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `SHR-${new Date().getFullYear()}-${suffix}`;
}

const DELIVERY_THRESHOLD = 999;
const DELIVERY_FEE = 99;

const STEP_LABELS: Record<Step, string> = {
  1: "Shipping",
  2: "Payment",
  3: "Review",
};

const PAYMENT_OPTIONS: {
  value: PaymentMethod;
  label: string;
  icon: React.ReactNode;
}[] = [
  {
    value: "upi",
    label: "UPI (GPay, PhonePe, Paytm)",
    icon: <Smartphone size={16} className="text-primary" />,
  },
  {
    value: "card",
    label: "Credit / Debit Card",
    icon: <CreditCard size={16} className="text-primary" />,
  },
  {
    value: "netbanking",
    label: "Net Banking",
    icon: <ShoppingBag size={16} className="text-primary" />,
  },
  {
    value: "cod",
    label: "Cash on Delivery",
    icon: <Package size={16} className="text-primary" />,
  },
];

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Delhi",
  "Jammu & Kashmir",
  "Ladakh",
  "Puducherry",
];

const EMPTY_ADDRESS: ShippingAddress = {
  fullName: "",
  phone: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  pincode: "",
};

function StepIndicator({ currentStep }: { currentStep: Step }) {
  const steps: Step[] = [1, 2, 3];

  return (
    <div
      className="flex items-center gap-0"
      data-ocid="checkout-step-indicator"
    >
      {steps.map((step, i) => (
        <div key={step} className="flex items-center">
          <div className="flex items-center gap-2">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-smooth ${
                step < currentStep
                  ? "bg-primary text-primary-foreground"
                  : step === currentStep
                    ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                    : "bg-muted text-muted-foreground"
              }`}
            >
              {step < currentStep ? <CheckCircle2 size={16} /> : step}
            </div>
            <span
              className={`text-xs font-semibold hidden sm:inline ${
                step === currentStep
                  ? "text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              {STEP_LABELS[step]}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div
              className={`w-8 sm:w-16 h-0.5 mx-2 ${
                step < currentStep ? "bg-primary" : "bg-border"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

interface OrderSummaryProps {
  itemCount: number;
  subtotal: number;
  savings: number;
  deliveryFee: number;
  grandTotal: number;
  compact?: boolean;
}

function OrderSummaryCard({
  itemCount,
  subtotal,
  savings,
  deliveryFee,
  grandTotal,
  compact,
}: OrderSummaryProps) {

  return (
    <div
      className="bg-card border border-border rounded-xl p-5 space-y-4 h-fit sticky top-24"
      data-ocid="checkout-order-summary"
    >
      <h2 className="font-display text-base font-bold text-foreground flex items-center gap-2">
        <ShoppingBag size={15} className="text-primary" /> Order Summary
      </h2>
      <Separator />
      <div className="space-y-2.5 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </span>
          <span>{formatPrice(subtotal + savings)}</span>
        </div>
        {savings > 0 && (
          <div className="flex justify-between text-emerald-700">
            <span>Discount</span>
            <span className="font-semibold">-{formatPrice(savings)}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span className="text-muted-foreground">Delivery</span>
          {deliveryFee === 0 ? (
            <span className="font-semibold text-emerald-700">FREE</span>
          ) : (
            <span>{formatPrice(deliveryFee)}</span>
          )}
        </div>
      </div>
      <Separator />
      <div className="flex justify-between font-bold text-base">
        <span>Total</span>
        <span>{formatPrice(grandTotal)}</span>
      </div>
      {savings > 0 && !compact && (
        <p className="text-xs text-emerald-700 font-semibold bg-emerald-50/60 rounded-lg py-2 text-center">
          🎉 You save {formatPrice(savings)}
        </p>
      )}
    </div>
  );
}

export function CheckoutPage() {
  const { items, totalPrice, totalSavings, clearCart } = useCartContext();
  const { userId } = useAuth();
  const [step, setStep] = useState<Step>(1);
  const [address, setAddress] = useState<ShippingAddress>(EMPTY_ADDRESS);
  const [addressErrors, setAddressErrors] = useState<Partial<ShippingAddress>>(
    {},
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [orderId, setOrderId] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  // Load Razorpay script
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const deliveryFee = totalPrice >= DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const grandTotal = totalPrice + deliveryFee;
  const paymentLabel = PAYMENT_OPTIONS.find(
    (opt) => opt.value === paymentMethod
  )?.label || "Select Payment Method";
  
  function validateAddress(): boolean {
    const errors: Partial<ShippingAddress> = {};
    if (!address.fullName.trim()) errors.fullName = "Required";
    if (!address.phone.match(/^[6-9]\d{9}$/))
      errors.phone = "Enter valid 10-digit mobile number";
    if (!address.addressLine1.trim()) errors.addressLine1 = "Required";
    if (!address.city.trim()) errors.city = "Required";
    if (!address.state.trim()) errors.state = "Required";
    if (!address.pincode.match(/^\d{6}$/))
      errors.pincode = "Enter valid 6-digit pincode";
    setAddressErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function handleAddressNext() {
    if (validateAddress()) setStep(2);
  }

  function saveCurrentOrder(id: string) {
    if (!userId) {
      throw new Error("Please login before placing your order");
    }

    saveOrderForUser({
      id,
      userId,
      date: new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(new Date()),
      status: "confirmed",
      total: grandTotal,
      savings: totalSavings,
      paymentMethod,
      shippingAddress: address,
      createdAt: Date.now(),
      items: items.map((item) => ({
        id: item.productId,
        name: item.product.name,
        brand: item.product.brand,
        size: item.size,
        color: item.color,
        qty: item.quantity,
        price: item.product.price,
        image: item.product.images[0] ?? "/assets/images/placeholder.svg",
      })),
    });
  }

  async function handlePlaceOrder() {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";
    setIsProcessing(true);
    setPaymentError(null);

    try {
      if (paymentMethod !== "cod") {
        const orderResponse = await fetch(`${apiBaseUrl}/payments/order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: grandTotal, currency: "INR" }),
      });

      if (!orderResponse.ok) throw new Error("Failed to create order");
      const razorpayOrder = await orderResponse.json();
      const checkoutAmount = Math.round(grandTotal * 100);
      if (!Number.isFinite(checkoutAmount) || checkoutAmount <= 0) {
        throw new Error("Invalid payment amount");
      }

      const Razorpay = (window as any).Razorpay;
      if (!Razorpay) throw new Error("Razorpay not loaded");

      const options = {
        key: "rzp_live_SElbMCml3XALWx",
        amount: checkoutAmount,
        currency: razorpayOrder.currency || "INR",
        name: "Simran's Vastra",
        description: `Order total ${formatPrice(grandTotal)}`,
        email: "customer@simrans-vastra.com",
        contact: address.phone,
        prefill: {
          name: address.fullName,
          contact: address.phone,
        },
        theme: { color: "#1f2937" },
        handler: async (response: any) => {
          try {
            const verifyResponse = await fetch(`${apiBaseUrl}/payments/verify`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                orderId: razorpayOrder.id,
                paymentId: response.razorpay_payment_id,
                signature: response.razorpay_signature,
              }),
            });

            const result = await verifyResponse.json();
            if (result.success) {
              const id = generateOrderId();
              saveCurrentOrder(id);
              setOrderId(id);
              setShowModal(true);
              clearCart();
              setIsProcessing(false);
            }
          } catch (error: any) {
            setPaymentError(error.message);
            setIsProcessing(false);
          }
        },
        modal: {
          ondismiss() {
            setPaymentError("Payment cancelled");
            setIsProcessing(false);
          },
        },
      };

      new Razorpay(options).open();
    } else {
      const id = generateOrderId();
      saveCurrentOrder(id);
      setOrderId(id);
      setShowModal(true);
      clearCart();
      setIsProcessing(false);
    }
    } catch (error: any) {
      setPaymentError(error.message);
      setIsProcessing(false);
    }
  }


  return (
    <>
      <div className="space-y-6 max-w-4xl mx-auto" data-ocid="checkout-page">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="font-display text-2xl font-bold text-foreground">
            Checkout
          </h1>
          <StepIndicator currentStep={step} />
        </div>

        <div className="grid lg:grid-cols-3 gap-6 items-start">
          {/* Main form area */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {/* Step 1 — Shipping Address */}
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-card border border-border rounded-xl p-5 space-y-5"
                  data-ocid="checkout-address-form"
                >
                  <h2 className="font-display text-base font-bold text-foreground flex items-center gap-2">
                    <MapPin size={16} className="text-primary" /> Delivery
                    Address
                  </h2>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2 space-y-1.5">
                      <Label htmlFor="fullName">Full Name *</Label>
                      <Input
                        id="fullName"
                        placeholder="Priya Sharma"
                        value={address.fullName}
                        onChange={(e) =>
                          setAddress((a) => ({
                            ...a,
                            fullName: e.target.value,
                          }))
                        }
                        data-ocid="checkout-fullname-input"
                        className={
                          addressErrors.fullName ? "border-destructive" : ""
                        }
                      />
                      {addressErrors.fullName && (
                        <p className="text-xs text-destructive">
                          {addressErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        placeholder="98765 43210"
                        value={address.phone}
                        onChange={(e) =>
                          setAddress((a) => ({ ...a, phone: e.target.value }))
                        }
                        data-ocid="checkout-phone-input"
                        className={
                          addressErrors.phone ? "border-destructive" : ""
                        }
                      />
                      {addressErrors.phone && (
                        <p className="text-xs text-destructive">
                          {addressErrors.phone}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="pincode">Pincode *</Label>
                      <Input
                        id="pincode"
                        placeholder="400001"
                        maxLength={6}
                        value={address.pincode}
                        onChange={(e) =>
                          setAddress((a) => ({ ...a, pincode: e.target.value }))
                        }
                        data-ocid="checkout-pincode-input"
                        className={
                          addressErrors.pincode ? "border-destructive" : ""
                        }
                      />
                      {addressErrors.pincode && (
                        <p className="text-xs text-destructive">
                          {addressErrors.pincode}
                        </p>
                      )}
                    </div>

                    <div className="col-span-2 space-y-1.5">
                      <Label htmlFor="address1">Address Line 1 *</Label>
                      <Input
                        id="address1"
                        placeholder="Flat / House No, Building"
                        value={address.addressLine1}
                        onChange={(e) =>
                          setAddress((a) => ({
                            ...a,
                            addressLine1: e.target.value,
                          }))
                        }
                        data-ocid="checkout-address1-input"
                        className={
                          addressErrors.addressLine1 ? "border-destructive" : ""
                        }
                      />
                      {addressErrors.addressLine1 && (
                        <p className="text-xs text-destructive">
                          {addressErrors.addressLine1}
                        </p>
                      )}
                    </div>

                    <div className="col-span-2 space-y-1.5">
                      <Label htmlFor="address2">
                        Address Line 2{" "}
                        <span className="text-muted-foreground text-xs">
                          (optional)
                        </span>
                      </Label>
                      <Input
                        id="address2"
                        placeholder="Area, Colony, Landmark"
                        value={address.addressLine2 ?? ""}
                        onChange={(e) =>
                          setAddress((a) => ({
                            ...a,
                            addressLine2: e.target.value,
                          }))
                        }
                        data-ocid="checkout-address2-input"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        placeholder="Mumbai"
                        value={address.city}
                        onChange={(e) =>
                          setAddress((a) => ({ ...a, city: e.target.value }))
                        }
                        data-ocid="checkout-city-input"
                        className={
                          addressErrors.city ? "border-destructive" : ""
                        }
                      />
                      {addressErrors.city && (
                        <p className="text-xs text-destructive">
                          {addressErrors.city}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="state">State *</Label>
                      <select
                        id="state"
                        value={address.state}
                        onChange={(e) =>
                          setAddress((a) => ({ ...a, state: e.target.value }))
                        }
                        data-ocid="checkout-state-input"
                        className={`flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring transition-colors ${
                          addressErrors.state
                            ? "border-destructive"
                            : "border-input"
                        }`}
                      >
                        <option value="">Select state</option>
                        {INDIAN_STATES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      {addressErrors.state && (
                        <p className="text-xs text-destructive">
                          {addressErrors.state}
                        </p>
                      )}
                    </div>
                  </div>

                  <Button
                    className="w-full bg-primary text-primary-foreground h-11 font-semibold gap-2"
                    onClick={handleAddressNext}
                    data-ocid="checkout-continue-to-payment"
                  >
                    Continue to Payment <ChevronRight size={16} />
                  </Button>
                </motion.div>
              )}

              {/* Step 2 — Payment */}
              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-card border border-border rounded-xl p-5 space-y-5"
                  data-ocid="checkout-payment-form"
                >
                  <h2 className="font-display text-base font-bold text-foreground flex items-center gap-2">
                    <CreditCard size={16} className="text-primary" /> Payment
                    Method
                  </h2>

                  <RadioGroup
                    value={paymentMethod}
                    onValueChange={(v) => setPaymentMethod(v as PaymentMethod)}
                    className="space-y-2"
                  >
                    {PAYMENT_OPTIONS.map((method) => (
                      <label
                        key={method.value}
                        htmlFor={`pay-${method.value}`}
                        className="flex items-center gap-3 border border-border rounded-lg p-3.5 cursor-pointer hover:bg-muted/40 transition-colors has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5"
                      >
                        <RadioGroupItem
                          id={`pay-${method.value}`}
                          value={method.value}
                          data-ocid={`checkout-payment-${method.value}`}
                        />
                        {method.icon}
                        <span className="text-sm font-medium text-foreground">
                          {method.label}
                        </span>
                      </label>
                    ))}
                  </RadioGroup>

                  <div className="flex gap-3 pt-2">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => setStep(1)}
                    >
                      Back
                    </Button>
                    <Button
                      className="flex-1 bg-primary text-primary-foreground font-semibold gap-1.5"
                      onClick={() => setStep(3)}
                      data-ocid="checkout-continue-to-review"
                    >
                      Review Order <ChevronRight size={16} />
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 3 — Review */}
              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                  data-ocid="checkout-review"
                >
                  {/* Shipping summary */}
                  <div className="bg-card border border-border rounded-xl p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-sm font-bold text-foreground flex items-center gap-2">
                        <MapPin size={14} className="text-primary" /> Delivering
                        To
                      </h3>
                      <button
                        type="button"
                        className="text-xs text-primary font-semibold hover:underline"
                        onClick={() => setStep(1)}
                      >
                        Edit
                      </button>
                    </div>
                    <div className="text-sm text-foreground">
                      <p className="font-semibold">{address.fullName}</p>
                      <p className="text-muted-foreground mt-0.5">
                        {address.addressLine1}
                        {address.addressLine2
                          ? `, ${address.addressLine2}`
                          : ""}
                        , {address.city}, {address.state} — {address.pincode}
                      </p>
                      <p className="text-muted-foreground">
                        📞 {address.phone}
                      </p>
                    </div>
                  </div>

                  {/* Payment summary */}
                  <div className="bg-card border border-border rounded-xl p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-sm font-bold text-foreground flex items-center gap-2">
                        <CreditCard size={14} className="text-primary" />{" "}
                        Payment
                      </h3>
                      <button
                        type="button"
                        className="text-xs text-primary font-semibold hover:underline"
                        onClick={() => setStep(2)}
                      >
                        Change
                      </button>
                    </div>
                    <p className="text-sm text-foreground">{paymentLabel}</p>
                  </div>

                  {/* Items preview */}
                  <div className="bg-card border border-border rounded-xl p-5 space-y-3">
                    <h3 className="font-display text-sm font-bold text-foreground flex items-center gap-2">
                      <Package size={14} className="text-primary" /> Items (
                      {items.length})
                    </h3>
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div
                          key={`${item.productId}-${item.size}-${item.color}`}
                          className="flex gap-3 items-center"
                        >
                          <img
                            src={
                              item.product.images[0] ??
                              "/assets/images/placeholder.svg"
                            }
                            alt={item.product.name}
                            className="w-12 h-16 object-cover rounded-lg flex-shrink-0"
                            style={{ aspectRatio: "3/4" }}
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold text-primary uppercase tracking-wide">
                              {item.product.brand}
                            </p>
                            <p className="text-sm font-medium text-foreground line-clamp-1">
                              {item.product.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {item.size} · {item.color} · Qty: {item.quantity}
                            </p>
                          </div>
                          <span className="text-sm font-bold text-foreground flex-shrink-0">
                            {formatPrice(item.product.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Estimated delivery */}
                  <div className="bg-muted/40 rounded-xl px-4 py-3 flex items-center gap-3">
                    <CheckCircle2
                      size={16}
                      className="text-emerald-600 flex-shrink-0"
                    />
                    <p className="text-sm text-foreground">
                      Estimated delivery:{" "}
                      <span className="font-semibold">3–5 business days</span>
                    </p>
                  </div>

                  <div className="flex gap-3 pt-1">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => setStep(2)}
                    >
                      Back
                    </Button>
                    <Button
                      className="flex-1 bg-primary text-primary-foreground font-semibold h-11 disabled:opacity-50"
                      onClick={handlePlaceOrder}
                      disabled={isProcessing}
                      data-ocid="checkout-place-order-btn"
                    >
                      {isProcessing ? "Processing..." : `Place Order · ${formatPrice(grandTotal)}`}
                    </Button>
                  </div>
                  {paymentError && (
                    <p className="text-xs text-destructive text-center bg-red-50 rounded p-2">
                      {paymentError}
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order summary sidebar */}
          <OrderSummaryCard
            itemCount={items.length}
            subtotal={totalPrice}
            savings={totalSavings}
            deliveryFee={deliveryFee}
            grandTotal={grandTotal}
          />
        </div>
      </div>

      {/* Order Confirmation Modal */}
      <AlertDialog open={showModal} onOpenChange={setShowModal}>
        <AlertDialogContent
          className="max-w-sm text-center"
          data-ocid="checkout-confirmation-modal"
        >
          <AlertDialogHeader>
            <div className="flex justify-center mb-2">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center"
              >
                <CheckCircle2 size={36} className="text-primary" />
              </motion.div>
            </div>
            <AlertDialogTitle className="font-display text-xl font-bold text-foreground">
              Order Confirmed! 🎉
            </AlertDialogTitle>
          </AlertDialogHeader>

          <p className="text-sm text-muted-foreground -mt-2">
            Thank you for shopping with Simran's Vastra! Your order is being prepared.
          </p>

          <div className="bg-muted/40 rounded-xl p-4 text-left space-y-2.5 text-sm mt-2">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Order ID</span>
              <Badge
                variant="outline"
                className="font-mono text-xs font-bold text-primary border-primary/30"
              >
                #{orderId}
              </Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Paid</span>
              <span className="font-bold text-foreground">
                {formatPrice(grandTotal)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Payment</span>
              <span className="font-medium text-foreground">
                {paymentLabel}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Est. Delivery</span>
              <span className="font-medium text-foreground">
                3–5 business days
              </span>
            </div>
          </div>

          <AlertDialogFooter className="flex-col sm:flex-row gap-2 mt-2">
            <Button
              asChild
              variant="outline"
              className="flex-1"
              onClick={() => setShowModal(false)}
            >
              <Link to="/orders">View Orders</Link>
            </Button>
            <Button
              asChild
              className="flex-1 bg-primary text-primary-foreground font-semibold"
              onClick={() => setShowModal(false)}
            >
              <Link to="/">Continue Shopping</Link>
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
