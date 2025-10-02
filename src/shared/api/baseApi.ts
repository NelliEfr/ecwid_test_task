import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { ECWID_CONFIG } from 'shared/config/ecwid';

const ecwidFetch = fetchBaseQuery({
  baseUrl: `https://app.ecwid.com/api/v3/${ECWID_CONFIG.storeId}`,
  prepareHeaders: (headers) => {
    headers.set('Authorization', `Bearer ${ECWID_CONFIG.publicToken}`);
    headers.set('Content-Type', 'application/json');
    return headers;
  },
});

export const baseApi = createApi({
  reducerPath: 'api', 
  baseQuery: ecwidFetch,
  tagTypes: ['Products', 'Categories'],
  endpoints: () => ({}),
});
