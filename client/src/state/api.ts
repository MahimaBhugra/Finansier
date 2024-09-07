import { fetchBaseQuery, createApi } from "@reduxjs/toolkit/query/react";
import {
  GetKpisResponse,
  GetProductsResponse,
  GetTransactionsResponse,
} from "./types";


export const api = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: "https://finansier-backend.onrender.com"}),//the end point of the API 
  reducerPath: "main",//reducerPath is a configuration option that specifies where the API slice reducer should be attached in your root state
  tagTypes: ["kpis", "Products","Transactions"],
  endpoints: (build) => ({ //define all the queries we want to have,we get this build directly from the arguments of this function
    getKpis: build.query<Array<GetKpisResponse>, void>({//getkpis is just a name 
      query: () => "kpi/kpis/",//path we need to fetch the data from
      providesTags: ["kpis"],
    }),
    getProducts: build.query<Array<GetProductsResponse>, void>({//getkpis is just a name 
      query: () => "product/products/",//path we need to fetch the data from
      providesTags: ["Products"],
    }),
      getTransactions: build.query<Array<GetTransactionsResponse>, void>({//getkpis is just a name 
      query: () => "transaction/transactions/",//path we need to fetch the data from
      providesTags: ["Transactions"],
    })
  })
})

// Export the auto-generated hook for the `getkpis` query endpoint
export const { useGetKpisQuery, useGetProductsQuery, useGetTransactionsQuery} = api;
