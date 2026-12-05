import { IProduct } from "@/interfaces";
import { API_URL } from "@/app/baseQuery";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export const formatPrice = (n: number) => money.format(n);

export const formatDate = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—";

// Strapi's local upload provider returns relative urls
export const mediaUrl = (url?: string | null) => {
  if (!url) return "";
  return url.startsWith("/uploads") && API_URL ? API_URL + url : url;
};

export const productImages = (p: IProduct) => {
  const gallery = p.attributes.images?.data?.map((m) => mediaUrl(m.attributes.url)) ?? [];
  const thumb = mediaUrl(p.attributes.thumbnail?.data?.attributes.url);
  return gallery.length ? gallery : thumb ? [thumb] : [];
};

export const thumbOf = (p: IProduct) => mediaUrl(p.attributes.thumbnail?.data?.attributes.url) || productImages(p)[0] || "";

export const categoryNames = (p: IProduct) => p.attributes.categories?.data?.map((c) => c.attributes.title) ?? [];

export const SHIPPING_FREE_FROM = 100;
export const SHIPPING_FLAT = 8;
export const shippingFor = (subtotal: number) => (subtotal === 0 || subtotal >= SHIPPING_FREE_FROM ? 0 : SHIPPING_FLAT);

export const getErrorMessage = (err: unknown, fallback = "Something went wrong") => {
  const e = err as { data?: { error?: { message?: string } }; error?: string; status?: number | string };
  if (e?.data?.error?.message) return e.data.error.message;
  if (e?.status === "FETCH_ERROR") return "Can't reach the server right now";
  return fallback;
};
