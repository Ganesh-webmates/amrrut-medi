import { apiSlice } from "../apiSlice";

const treatmentApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getTreatments: builder.query({
      query: () => ({
        url: "/treatments",
        method: "GET",
      }),
      providesTags: ["treatments"],
    }),
    treatmentDetail: builder.mutation({
      query: ({ body, slug }) => ({
        url: `/treatments/${slug}`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["treatments"],
    }),
  }),
});

export const { useGetTreatmentsQuery, useTreatmentDetailMutation } = treatmentApi;
