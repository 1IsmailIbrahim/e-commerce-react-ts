import { BaseQueryFn, FetchArgs, FetchBaseQueryError, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { handle } from "@/mock/strapi";
import { getToken } from "@/lib/session";

export const API_URL = (import.meta.env.VITE_STRAPI_URL as string | undefined)?.replace(/\/$/, "");
export const isDemo = !API_URL;

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

const mockQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (args) => {
  const req: FetchArgs = typeof args === "string" ? { url: args } : args;
  const { url, method = "GET", body } = req;
  await wait(150 + Math.random() * 250);
  const res = await handle({ url, method, body, token: getToken() });
  return "error" in res ? { error: res.error as FetchBaseQueryError } : { data: res.data };
};

export const baseQuery = API_URL
  ? fetchBaseQuery({
      baseUrl: API_URL,
      prepareHeaders: (headers) => {
        const token = getToken();
        if (token) headers.set("Authorization", `Bearer ${token}`);
        return headers;
      },
    })
  : mockQuery;
