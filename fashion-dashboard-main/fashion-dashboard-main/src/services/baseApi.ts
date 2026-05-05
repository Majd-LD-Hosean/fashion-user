import {
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react'
import toast from 'react-hot-toast'

const baseQuery = async (
  args: string | FetchArgs,
  api: any,
  extraOptions: any,
) => {
  const rawBaseQuery = fetchBaseQuery({
  baseUrl: process.env.HOST_API,
  prepareHeaders: (headers, { getState }: any) => {
    const token = localStorage.getItem('TOKEN')

    if (token) {
      headers.set('Authorization', `Bearer ${token}`)
    }

  
    headers.set('Origin', 'http://localhost:3000')

    return headers
  },
})


  const result = await rawBaseQuery(args, api, extraOptions)
   if (result.error) {
     const { status, data } = result.error as FetchBaseQueryError
     const errorData = data as { message: string }
     switch (status) {
       case 401:
         console.error('Unauthorized: Token might be expired')
         toast.error(errorData.message ?? '')
         window.location.href = '/login'
         // Optionally, trigger a logout action or refresh token logic
         break
       case 403:
         console.error('Forbidden: Access denied')
         toast.error(errorData.message ?? '')
         setTimeout(() => {
           window.location.href = '/'
         }, 2000)
         break
       case 404:
         console.error('Not Found: Check the endpoint or resource')
         toast.error(errorData.message ?? '')
         break
       case 422:
         console.error('Unprocessable Entity:', data)
         toast.error(errorData.message ?? '')
         break
       case 500:
         console.error('Internal Server Error: Try again later')
         toast.error(errorData.message ?? '')
         break
       default:
         console.error('An unknown error occurred:', data)
         toast.error(errorData.message ?? '')
     }
   }

   return result
}

// initialize an empty api service that we'll inject endpoints into later as needed
export const baseApi = createApi({
  baseQuery: baseQuery,
  endpoints: () => ({}),
  refetchOnReconnect: true,
  refetchOnMountOrArgChange: true,
  serializeQueryArgs: ({ endpointName }) => {
    return endpointName
  },
})
