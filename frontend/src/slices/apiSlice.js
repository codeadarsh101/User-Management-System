import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Add this line - gets URL from environment variable
const BASE_URL = import.meta.env.VITE_API_URL || '';

const baseQuery = fetchBaseQuery({ 
    baseUrl: BASE_URL,  // Changed from baseQuery to baseUrl
    credentials: 'include'  // Important for cookies
});

export const apiSlice = createApi({ 
    baseQuery: baseQuery,
    tagTypes: ['User', 'Admin'],  // Add 'Admin' tag
    endpoints: (builder) => ( {} )
});