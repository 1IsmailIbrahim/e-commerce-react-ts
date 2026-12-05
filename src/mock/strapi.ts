// A small in-browser stand-in for the Strapi API.
// Same routes and response shapes, data kept in localStorage.
import seed from "./seed.json";

interface RawProduct {
  id: number;
  title: string;
  description: string;
  price: number;
  stock: number;
  thumbnail: string;
  images: string[];
  categories: number[];
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

interface RawCategory {
  id: number;
  title: string;
  createdAt: string;
}

interface RawUser {
  id: number;
  username: string;
  email: string;
  password: string;
  admin: boolean;
  blocked: boolean;
  createdAt: string;
}

interface DB {
  products: RawProduct[];
  categories: RawCategory[];
  users: RawUser[];
}

export interface MockRequest {
  url: string;
  method: string;
  body?: unknown;
  token?: string | null;
}

export type MockResult = { data: unknown } | { error: { status: number; data: unknown } };

const KEY = "tenue-demo-db";

export const DEMO_ACCOUNTS = {
  customer: { email: "demo@tenue.shop", password: "demo1234" },
  admin: { email: "admin@tenue.shop", password: "admin1234" },
};

const customers = [
  "Maya Collins", "Omar Haddad", "Lena Fischer", "Theo Martin", "Nadia Rahman", "Jonas Berg", "Sofia Reyes",
  "Karim Saleh", "Ava Thompson", "Hugo Laurent", "Mina Park", "Leo Rossi", "Zara Ahmed", "Ethan Brooks",
];

const day = (n: number) => new Date(Date.UTC(2026, 6, 1) + n * 86400000).toISOString();

const fresh = (): DB => ({
  products: seed.products as RawProduct[],
  categories: seed.categories,
  users: [
    { id: 1, username: "Mona Khaled", email: DEMO_ACCOUNTS.admin.email, password: DEMO_ACCOUNTS.admin.password, admin: true, blocked: false, createdAt: day(0) },
    { id: 2, username: "Sara Adel", email: DEMO_ACCOUNTS.customer.email, password: DEMO_ACCOUNTS.customer.password, admin: false, blocked: false, createdAt: day(3) },
    ...customers.map((name, i) => ({
      id: i + 3,
      username: name,
      email: name.toLowerCase().replace(" ", ".") + "@mail.com",
      password: "password",
      admin: false,
      blocked: false,
      createdAt: day(10 + i * 9),
    })),
  ],
});

let db: DB | null = null;

const load = (): DB => {
  if (db) return db;
  try {
    const raw = localStorage.getItem(KEY);
    db = raw ? (JSON.parse(raw) as DB) : fresh();
  } catch {
    db = fresh();
  }
  return db;
};

const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(db));
  } catch {
    // storage full (big uploads) - keep it in memory for this visit
  }
};

export const resetDemoData = () => {
  localStorage.removeItem(KEY);
  db = null;
};

// helpers

const fail = (status: number, message: string, name = "ApplicationError"): MockResult => ({
  error: { status, data: { data: null, error: { status, name, message, details: {} } } },
});

const media = (url: string, id: number) => ({ id, attributes: { url } });

const toCategory = (c: RawCategory) => ({ id: c.id, attributes: { title: c.title, createdAt: c.createdAt } });

const toProduct = (p: RawProduct) => {
  const d = load();
  return {
    id: p.id,
    attributes: {
      title: p.title,
      description: p.description,
      price: p.price,
      stock: p.stock,
      createdAt: p.createdAt,
      updatedAt: p.updatedAt,
      publishedAt: p.publishedAt,
      thumbnail: { data: p.thumbnail ? media(p.thumbnail, p.id * 10) : null },
      images: { data: p.images.length ? p.images.map((url, i) => media(url, p.id * 10 + i + 1)) : null },
      categories: {
        data: p.categories
          .map((id) => d.categories.find((c) => c.id === id))
          .filter((c): c is RawCategory => !!c)
          .map(toCategory),
      },
    },
  };
};

const publicUser = (u: RawUser) => {
  const { password, ...rest } = u;
  void password;
  return rest;
};

const tokenFor = (u: RawUser) => `demo.${btoa(String(u.id))}.${Date.now().toString(36)}`;

const userFromToken = (token?: string | null) => {
  const id = token?.startsWith("demo.") ? Number(atob(token.split(".")[1] ?? "")) : NaN;
  return load().users.find((u) => u.id === id);
};

const nextId = (rows: { id: number }[]) => rows.reduce((max, r) => Math.max(max, r.id), 0) + 1;

const readFile = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

// Strapi takes multipart bodies as `data` (JSON string) plus `files.<field>`
const readBody = async (body: unknown) => {
  if (body instanceof FormData) {
    const raw = body.get("data");
    const data = typeof raw === "string" ? JSON.parse(raw) : {};
    const file = body.get("files.thumbnail");
    return { data, thumbnail: file instanceof File && file.size ? await readFile(file) : undefined };
  }
  const json = (body ?? {}) as { data?: Record<string, unknown> };
  return { data: json.data ?? json, thumbnail: undefined };
};

const paginate = <T,>(rows: T[], params: URLSearchParams) => {
  const pageSize = Math.min(Number(params.get("pagination[pageSize]")) || 25, 100);
  const page = Math.max(Number(params.get("pagination[page]")) || 1, 1);
  const pageCount = Math.max(Math.ceil(rows.length / pageSize), 1);
  return {
    rows: rows.slice((page - 1) * pageSize, page * pageSize),
    pagination: { page, pageSize, pageCount, total: rows.length },
  };
};

const listProducts = (params: URLSearchParams) => {
  let rows = [...load().products];
  const cat = params.get("filters[categories][id][$eq]");
  const q = params.get("filters[title][$containsi]")?.toLowerCase();
  const not = params.get("filters[id][$ne]");
  const maxPrice = params.get("filters[price][$lte]");
  const lowStock = params.get("filters[stock][$lte]");
  if (cat) rows = rows.filter((p) => p.categories.includes(Number(cat)));
  if (q) rows = rows.filter((p) => p.title.toLowerCase().includes(q));
  if (not) rows = rows.filter((p) => p.id !== Number(not));
  if (maxPrice) rows = rows.filter((p) => p.price <= Number(maxPrice));
  if (lowStock) rows = rows.filter((p) => p.stock <= Number(lowStock));

  const [field, dir] = (params.get("sort") ?? "createdAt:desc").split(":") as [keyof RawProduct, string];
  rows.sort((a, b) => {
    const x = a[field] ?? "";
    const y = b[field] ?? "";
    const r = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y));
    return dir === "desc" ? -r : r;
  });

  const { rows: page, pagination } = paginate(rows, params);
  return { data: page.map(toProduct), meta: { pagination } };
};

const cleanProduct = (data: Record<string, unknown>) => {
  const out: Partial<RawProduct> = {};
  if (typeof data.title === "string") out.title = data.title.trim();
  if (typeof data.description === "string") out.description = data.description.trim();
  if (data.price !== undefined) out.price = Number(data.price);
  if (data.stock !== undefined) out.stock = Math.max(0, Math.round(Number(data.stock)));
  if (Array.isArray(data.categories)) out.categories = data.categories.map(Number);
  return out;
};

export async function handle({ url, method, body, token }: MockRequest): Promise<MockResult> {
  const d = load();
  const u = new URL(url, "http://demo.local");
  const parts = u.pathname.replace(/^\/api\//, "").split("/").filter(Boolean);
  const [resource, rawId, extra] = parts;
  const id = rawId ? Number(rawId) : undefined;
  const me = userFromToken(token);
  const needAdmin = () => (!me ? fail(401, "Missing or invalid credentials", "UnauthorizedError") : !me.admin ? fail(403, "Forbidden", "ForbiddenError") : null);

  // auth
  if (resource === "auth" && rawId === "local" && method === "POST") {
    const input = (body ?? {}) as Record<string, string>;
    if (extra === "register") {
      const email = input.email?.trim().toLowerCase();
      if (!email || !input.username?.trim() || (input.password ?? "").length < 6) return fail(400, "Please fill in every field", "ValidationError");
      if (d.users.some((x) => x.email === email)) return fail(400, "Email or Username are already taken", "ValidationError");
      const user: RawUser = { id: nextId(d.users), username: input.username.trim(), email, password: input.password, admin: false, blocked: false, createdAt: new Date().toISOString() };
      d.users.push(user);
      save();
      return { data: { jwt: tokenFor(user), user: publicUser(user) } };
    }
    const ident = input.identifier?.trim().toLowerCase();
    const user = d.users.find((x) => x.email === ident || x.username.toLowerCase() === ident);
    if (!user || user.password !== input.password) return fail(400, "Invalid identifier or password", "ValidationError");
    return { data: { jwt: tokenFor(user), user: publicUser(user) } };
  }

  // users
  if (resource === "users") {
    if (rawId === "me") return me ? { data: publicUser(me) } : fail(401, "Missing or invalid credentials", "UnauthorizedError");
    const denied = needAdmin();
    if (denied) return denied;
    return { data: d.users.map(publicUser) };
  }

  // categories
  if (resource === "categories") {
    if (method === "GET") {
      if (id) {
        const c = d.categories.find((x) => x.id === id);
        return c ? { data: { data: toCategory(c), meta: {} } } : fail(404, "Not Found", "NotFoundError");
      }
      const rows = [...d.categories].sort((a, b) => a.id - b.id);
      const { rows: page, pagination } = paginate(rows, u.searchParams);
      return { data: { data: page.map(toCategory), meta: { pagination } } };
    }
    const denied = needAdmin();
    if (denied) return denied;
    if (method === "DELETE") {
      const c = d.categories.find((x) => x.id === id);
      if (!c) return fail(404, "Not Found", "NotFoundError");
      d.categories = d.categories.filter((x) => x.id !== id);
      d.products.forEach((p) => (p.categories = p.categories.filter((cid) => cid !== id)));
      save();
      return { data: { data: toCategory(c), meta: {} } };
    }
    const { data } = await readBody(body);
    const title = String(data.title ?? "").trim();
    if (!title) return fail(400, "title must be defined.", "ValidationError");
    if (d.categories.some((x) => x.title.toLowerCase() === title.toLowerCase() && x.id !== id)) return fail(400, "This attribute must be unique", "ValidationError");
    if (method === "POST") {
      const c = { id: nextId(d.categories), title, createdAt: new Date().toISOString() };
      d.categories.push(c);
      save();
      return { data: { data: toCategory(c), meta: {} } };
    }
    const c = d.categories.find((x) => x.id === id);
    if (!c) return fail(404, "Not Found", "NotFoundError");
    c.title = title;
    save();
    return { data: { data: toCategory(c), meta: {} } };
  }

  // products
  if (resource === "products") {
    if (method === "GET") {
      if (id) {
        const p = d.products.find((x) => x.id === id);
        return p ? { data: { data: toProduct(p), meta: {} } } : fail(404, "Not Found", "NotFoundError");
      }
      return { data: listProducts(u.searchParams) };
    }
    const denied = needAdmin();
    if (denied) return denied;
    if (method === "DELETE") {
      const p = d.products.find((x) => x.id === id);
      if (!p) return fail(404, "Not Found", "NotFoundError");
      d.products = d.products.filter((x) => x.id !== id);
      save();
      return { data: { data: toProduct(p), meta: {} } };
    }
    const { data, thumbnail } = await readBody(body);
    const fields = cleanProduct(data);
    if (method === "POST") {
      if (!fields.title || !fields.price) return fail(400, "title and price are required", "ValidationError");
      const now = new Date().toISOString();
      const p: RawProduct = {
        id: nextId(d.products),
        title: fields.title,
        description: fields.description ?? "",
        price: fields.price,
        stock: fields.stock ?? 0,
        categories: fields.categories ?? [],
        thumbnail: thumbnail ?? "",
        images: [],
        createdAt: now,
        updatedAt: now,
        publishedAt: now,
      };
      d.products.push(p);
      save();
      return { data: { data: toProduct(p), meta: {} } };
    }
    const p = d.products.find((x) => x.id === id);
    if (!p) return fail(404, "Not Found", "NotFoundError");
    Object.assign(p, fields, { updatedAt: new Date().toISOString() });
    if (thumbnail) {
      p.thumbnail = thumbnail;
      p.images = [];
    }
    save();
    return { data: { data: toProduct(p), meta: {} } };
  }

  return fail(404, "Not Found", "NotFoundError");
}
