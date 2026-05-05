import {
  createApi, fetchBaseQuery
} from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.HOST_API,
});

// initialize an empty api service that we'll inject endpoints into later as needed
export const baseApi = createApi({
  baseQuery: baseQuery,
  endpoints: () => ({}),
  refetchOnReconnect: true,
  refetchOnMountOrArgChange: true,
  serializeQueryArgs: ({ endpointName }) => {
    return endpointName;
  },
});
