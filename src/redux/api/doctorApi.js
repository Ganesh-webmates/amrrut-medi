import { apiSlice } from "../apiSlice";

const doctorApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getDoctors: builder.query({
      query: () => ({
        url: "/doctors",
        method: "GET",
      }),
      providesTags: ["doctors"],
    }),
    getDoctorDetail: builder.mutation({
      query: ({ slug, body }) => ({
        url: `/doctors/${slug}`,
        method: "POST",
        body,
      }),
      providesTags: ["doctors"],
    }),
  }),
});

export const { useGetDoctorsQuery, useGetDoctorDetailMutation } = doctorApi;
