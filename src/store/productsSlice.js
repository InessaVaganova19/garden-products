import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API_BASE_URL } from "../consts";
import { filterProducts } from "../utils/filterProducts";

const initialState = {
    allProducts: [],
    filteredProducts: [],
    currentProduct: null,
    loading: false,
    error: null,
    filters: {},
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
        const response = await fetch(`${API_BASE_URL}/products/${productId}`);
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
        updateFilters: (state, action) => {
            // console.log("update filters");
            if (
                JSON.stringify(action.payload) === JSON.stringify(state.filters)
            ) {
                return;
            }
            state.filters = { ...state.filters, ...action.payload };
            state.filteredProducts = filterProducts(
                state.allProducts,
                state.filters
            );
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
                state.filteredProducts = filterProducts(
                    state.allProducts,
                    state.filters
                );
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
                state.currentProduct = action.payload[0];
                console.log(state.currentProduct);
            })
            .addCase(fetchProductById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    },
});

export const { clearCurrentProduct, updateFilters } = productsSlice.actions;

export const selectAllProducts = (state) => state.products.allProducts;
export const selectFilteredProducts = (state) =>
    state.products.filteredProducts;
export const selectAllSaleProducts = (state) =>
    state.products.allProducts.filter(
        (product) => product.discont_price !== null
    );
export const selectCurrentProduct = (state) => state.products.currentProduct;
export const selectProductsLoading = (state) => state.products.loading;
export const selectProductsError = (state) => state.products.error;

export default productsSlice.reducer;
