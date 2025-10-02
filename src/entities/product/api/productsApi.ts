import { baseApi } from "shared/api/baseApi";
import type { Product } from "../model/types";

export type GetProductsArgs = {
  category?: number;   
  offset?: number;     
};

export const productsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({

    getProducts: build.query<Product[], GetProductsArgs | void>({
      query: (args) => {
        const { category, offset = 0 } = args ?? {};
        const params: Record<string, string | number> = {};
        if (offset) params.offset = offset;
        if (typeof category === "number") params.category = category;

        return { url: "/products", method: "GET", params };
      },
      transformResponse: (resp: { items?: Product[] } | Product[]) =>
        Array.isArray(resp) ? resp : resp.items ?? [],
      providesTags: ["Products"],
    }),

    getProductById: build.query<Product, number | string>({
      query: (id) => ({ url: `/products/${id}`, method: "GET" }),
      transformResponse: (resp: Product) => resp,
      providesTags: ["Products"],
    }),
  }),
  overrideExisting: false,
});

export const { 
  useGetProductsQuery,
  useGetProductByIdQuery
} = productsApi;

