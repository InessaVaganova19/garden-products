import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API_BASE_URL } from "../consts";

const initialState = {
    allProducts: [],
    currentProduct: null,
    productProducts: [],
    loading: false,
    error: null,
};

export const fetchAllProducts = createAsyncThunk(
    "products/fetchAllProducts",
    async () => {
        const response = await fetch(`${API_BASE_URL}/products/all`);
        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }
        const data = await response.json();
        return data;
    }
);

export const fetchProductById = createAsyncThunk(
    "products/fetchProductById",
    async (productId) => {
        const response = await fetch(
            `${API_BASE_URL}/products/${productId}`
        );
        if (!response.ok) {
            throw new Error("Failed to fetch product");
        }
        const data = await response.json();
        return data;
    }
);

const productsSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        clearCurrentProduct: (state) => {
            state.currentProduct = null;
            state.productProducts = [];
        },
    },
    extraReducers: (builder) => {
        builder
            // Fetch all products
            .addCase(fetchAllProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAllProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.allProducts = action.payload;
            })
            .addCase(fetchAllProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            // Fetch product by ID
            .addCase(fetchProductById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProductById.fulfilled, (state, action) => {
                state.loading = false;
                state.currentProduct = action.payload.product;
                state.productProducts = action.payload.data;
            })
            .addCase(fetchProductById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    },
});

export const { clearCurrentProduct } = productsSlice.actions;

export const selectAllProducts = (state) => state.products.allProducts;
export const selectAllSaleProducts = (state) => state.products.allProducts.filter(product => product.discont_price !== null);
export const selectCurrentProduct = (state) =>
    state.products.currentProduct;
export const selectProductProducts = (state) =>
    state.products.productProducts;
export const selectProductsLoading = (state) => state.products.loading;
export const selectProductsError = (state) => state.products.error;

export default productsSlice.reducer;
