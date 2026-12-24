import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_BACKEND_BASE_URL,
  prepareHeaders: (headers) => {
    const token = Cookies.get("token");
    if (!token) return headers;

    const tokenType = Cookies.get("token_type") || "Bearer";
    headers.set("Authorization", `${tokenType} ${token}`);
    return headers;
  },
});

const rewriteMediaUrls = (value) => {
  if (Array.isArray(value)) {
    return value.map(rewriteMediaUrls);
  }

  if (!value || typeof value !== "object") {
    return value;
  }

  return Object.fromEntries(
    Object.entries(value).map(([key, fieldValue]) => {
      if (
        typeof fieldValue === "string" &&
        key.endsWith("_url") &&
        fieldValue.includes("/amrut-medi/uploads/")
      ) {
        return [
          key,
          fieldValue.replace(
            "/amrut-medi/uploads/",
            "/amrut-medi/public/uploads/",
          ),
        ];
      }

      return [key, rewriteMediaUrls(fieldValue)];
    }),
  );
};

const baseQuery = async (args, api, extraOptions) => {
  const result = await rawBaseQuery(args, api, extraOptions);

  if (result.data) {
    result.data = rewriteMediaUrls(result.data);
  }

  return result;
};

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery,
  tagTypes: [
    "treatments",
    "doctors",
  ],
  endpoints: (builder) => ({}),
});
