import {
  OfferData, TResponse
} from '@/types'
import { baseApi } from './baseApi'
import apiRoutes from '@/api'

const offersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllOffers: builder.query<TResponse<OfferData, true>, void>({
      query: () => {
        return {
          url: `${apiRoutes.offers.active}`,
        }
      },
      serializeQueryArgs: ({ endpointName }) => {
        return endpointName
      },
      forceRefetch({ currentArg, previousArg }) {
        return currentArg !== previousArg
      },
    }),
  }),
  overrideExisting: false,
})

export const {
  useGetAllOffersQuery,
} = offersApi
