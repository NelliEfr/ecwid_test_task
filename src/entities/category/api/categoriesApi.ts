import { baseApi } from "shared/api/baseApi";
import type { Category } from "../model/types";

export const categoriesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCategories: build.query<Category[], void>({
        query: () => ({
            url: "/categories",
            method: "GET",
            params: {
              parent: 0,               
              withSubcategories: false,
            },
        }),
        transformResponse: (resp: { items: Category[] }) => resp.items,
        providesTags: ['Categories'],
    }),

    getChildCategories: build.query<Category[], number | string>({
        query: (parentId) => ({
          url: "/categories",
          method: "GET",
          params: { parent: parentId },      
        }),
        transformResponse: (resp: { items: Category[] }) => resp.items,
        providesTags: ['Categories']
      }),
  }),
  overrideExisting: false,
});

export const { useGetCategoriesQuery, useGetChildCategoriesQuery } = categoriesApi;
