import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { API_BASE_URL } from "../consts";

const initialState = {
    allCategories: [],
    currentCategory: null,
    categoryProducts: [],
    loading: false,
    error: null,
};

export const fetchAllCategories = createAsyncThunk(
    "categories/fetchAllCategories",
    async () => {
        const response = await fetch(`${API_BASE_URL}/categories/all`);
        if (!response.ok) {
            throw new Error("Failed to fetch categories");
        }
        const data = await response.json();
        return data;
    }
);

export const fetchCategoryById = createAsyncThunk(
    "categories/fetchCategoryById",
    async (categoryId) => {
        const response = await fetch(
            `${API_BASE_URL}/categories/${categoryId}`
        );
        if (!response.ok) {
            throw new Error("Failed to fetch category");
        }
        const data = await response.json();
        return data;
    }
);

const categoriesSlice = createSlice({
    name: "categories",
    initialState,
    reducers: {
        clearCurrentCategory: (state) => {
            state.currentCategory = null;
            state.categoryProducts = [];
        },
    },
    extraReducers: (builder) => {
        builder
            // Fetch all categories
            .addCase(fetchAllCategories.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAllCategories.fulfilled, (state, action) => {
                state.loading = false;
                state.allCategories = action.payload;
            })
            .addCase(fetchAllCategories.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            // Fetch category by ID
            .addCase(fetchCategoryById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCategoryById.fulfilled, (state, action) => {
                state.loading = false;
                state.currentCategory = action.payload.category;
                state.categoryProducts = action.payload.data;
            })
            .addCase(fetchCategoryById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    },
});

export const { clearCurrentCategory } = categoriesSlice.actions;

export const selectAllCategories = (state) => state.categories.allCategories;
export const selectCurrentCategory = (state) =>
    state.categories.currentCategory;
export const selectCategoryProducts = (state) =>
    state.categories.categoryProducts;
export const selectCategoriesLoading = (state) => state.categories.loading;
export const selectCategoriesError = (state) => state.categories.error;

export default categoriesSlice.reducer;
