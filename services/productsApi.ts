import { ProductData, TResponse } from "@/types";
import { baseApi } from "./baseApi";
import apiRoutes from "@/api";

const productsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<
      TResponse<ProductData, true>,
      { CatalogId?: string }
    >({
      query: ({ CatalogId }) => {
        return {
          url: `${apiRoutes.products.index}`,
          params: { CatalogId },
        };
      },
      serializeQueryArgs: ({ endpointName }) => {
        return endpointName;
      },
      forceRefetch({ currentArg, previousArg }) {
        return currentArg !== previousArg;
      },
    }),

    deleteProduct: builder.mutation<void, string>({
      query: (id) => ({
        url: apiRoutes.products.buttons.delete + `?Id=${id}`,
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      }),
    }),
  }),
  overrideExisting: false,
});

export const {
  useDeleteProductMutation,
  useGetProductsQuery,
} = productsApi;
