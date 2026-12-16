export type PublicOrder = {
  orderNumber: string;
  createdAt: string;
  status: string;
  paymentStatus: string;
  subtotal: number;
  shipping: number;
  total: number;
  currency: string;
  customer: {
    fullName: string;
    phone: string;
    email?: string;
    line1: string;
    line2: string;
    city: string;
    state: string;
    pincode: string;
    deliveryInstructions?: string;
  };
  items: {
    name: string;
    sku: string;
    size: string;
    color: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
    image?: string;
    isDemo?: boolean;
  }[];
};

export function formatRupees(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
