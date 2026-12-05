import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "./baseQuery";
import { IAuthResponse, ICategoriesResponse, IProductResponse, IProductsResponse, IUser } from "@/interfaces";

export interface ProductQuery {
  category?: number;
  q?: string;
  sort?: string;
  page?: number;
  pageSize?: number;
  exclude?: number;
  maxPrice?: number;
  maxStock?: number;
}

const productsUrl = (a: ProductQuery) => {
  const p = new URLSearchParams({ populate: "*" });
  if (a.category) p.set("filters[categories][id][$eq]", String(a.category));
  if (a.q) p.set("filters[title][$containsi]", a.q);
  if (a.exclude) p.set("filters[id][$ne]", String(a.exclude));
  if (a.maxPrice) p.set("filters[price][$lte]", String(a.maxPrice));
  if (a.maxStock !== undefined) p.set("filters[stock][$lte]", String(a.maxStock));
  p.set("sort", a.sort ?? "createdAt:desc");
  p.set("pagination[page]", String(a.page ?? 1));
  p.set("pagination[pageSize]", String(a.pageSize ?? 12));
  return `/api/products?${p}`;
};

export const api = createApi({
  reducerPath: "api",
  baseQuery,
  tagTypes: ["Product", "Category", "User"],
  endpoints: (b) => ({
    getProducts: b.query<IProductsResponse, ProductQuery | void>({
      query: (a) => productsUrl(a ?? {}),
      providesTags: (r) => [...(r?.data.map((p) => ({ type: "Product" as const, id: p.id })) ?? []), { type: "Product", id: "LIST" }],
    }),
    getProduct: b.query<IProductResponse, number>({
      query: (id) => `/api/products/${id}?populate=*`,
      providesTags: (_r, _e, id) => [{ type: "Product", id }],
    }),
    createProduct: b.mutation<IProductResponse, FormData>({
      query: (body) => ({ url: "/api/products", method: "POST", body }),
      invalidatesTags: [{ type: "Product", id: "LIST" }],
    }),
    updateProduct: b.mutation<IProductResponse, { id: number; body: FormData }>({
      query: ({ id, body }) => ({ url: `/api/products/${id}`, method: "PUT", body }),
      invalidatesTags: (_r, _e, { id }) => [{ type: "Product", id }, { type: "Product", id: "LIST" }],
    }),
    deleteProduct: b.mutation<IProductResponse, number>({
      query: (id) => ({ url: `/api/products/${id}`, method: "DELETE" }),
      invalidatesTags: [{ type: "Product", id: "LIST" }],
    }),

    getCategories: b.query<ICategoriesResponse, void>({
      query: () => "/api/categories?pagination[pageSize]=100",
      providesTags: ["Category"],
    }),
    createCategory: b.mutation<unknown, FormData>({
      query: (body) => ({ url: "/api/categories", method: "POST", body }),
      invalidatesTags: ["Category"],
    }),
    updateCategory: b.mutation<unknown, { id: number; body: FormData }>({
      query: ({ id, body }) => ({ url: `/api/categories/${id}`, method: "PUT", body }),
      invalidatesTags: ["Category", "Product"],
    }),
    deleteCategory: b.mutation<unknown, number>({
      query: (id) => ({ url: `/api/categories/${id}`, method: "DELETE" }),
      invalidatesTags: ["Category", "Product"],
    }),

    getUsers: b.query<IUser[], void>({
      query: () => "/api/users",
      providesTags: ["User"],
    }),
    login: b.mutation<IAuthResponse, { identifier: string; password: string }>({
      query: (body) => ({ url: "/api/auth/local", method: "POST", body }),
    }),
    register: b.mutation<IAuthResponse, { username: string; email: string; password: string }>({
      query: (body) => ({ url: "/api/auth/local/register", method: "POST", body }),
      invalidatesTags: ["User"],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
  useGetUsersQuery,
  useLoginMutation,
  useRegisterMutation,
} = api;
