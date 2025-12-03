import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API_BASE_URL } from "../consts";

const initialState = {
    items: [],
    loading: false,
    orderLoading: false,
    error: null,
    totalAmount: 0,
    totalItems: 0,
    orderCreated: false,
    discountLoading: false,
    discountReceived: false,
};

export const makeOrder = createAsyncThunk("cart/makeOrder", async (product) => {
    const response = await fetch(`${API_BASE_URL}/order/send`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
    });
    const data = await response.json();
    return data;
});

export const sendDiscount = createAsyncThunk("cart/sendDiscount", async (product) => {
    const response = await fetch(`${API_BASE_URL}/sale/send`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
    });
    const data = await response.json();
    return data;
});

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addItem: (state, action) => {
            const existingItem = state.items.find(
                (item) => item.id === action.payload.item.id
            );

            const price =
                action.payload.item.discont_price !== null
                    ? action.payload.item.discont_price
                    : action.payload.item.price;

            if (existingItem) {
                existingItem.quantity += action.payload.quantity;
                state.totalItems += action.payload.quantity;
                state.totalAmount += action.payload.quantity * price;
            } else {
                state.items.push({
                    ...action.payload.item,
                    quantity: action.payload.quantity,
                });
                state.totalItems += action.payload.quantity;
                state.totalAmount += price;
            }
        },
        removeItem: (state, action) => {
            const index = state.items.findIndex(
                (item) => item.id === action.payload
            );
            if (index !== -1) {
                const item = state.items[index];
                const price =
                    item.discont_price !== null
                        ? item.discont_price
                        : item.price;
                state.totalAmount -= price * item.quantity;
                state.totalItems -= item.quantity;
                state.items.splice(index, 1);
            }
        },
        updateQuantity: (state, action) => {
            const { id, quantity } = action.payload;
            const item = state.items.find((item) => item.id === id);

            if (item) {
                const price =
                    item.discont_price !== null
                        ? item.discont_price
                        : item.price;

                const quantityDiff = quantity - item.quantity;
                state.totalAmount += price * quantityDiff;
                state.totalItems += quantityDiff;
                item.quantity = quantity;
            }
        },
        clearCart: (state) => {
            state.items = [];
            state.totalAmount = 0;
            state.totalItems = 0;
        },
        clearOrderCreated: (state) => {
            state.orderCreated = false;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(makeOrder.pending, (state) => {
                state.orderLoading = true;
                state.error = null;
            })
            .addCase(makeOrder.fulfilled, (state, action) => {
                state.orderLoading = false;
                state.items = [];
                state.orderCreated = true;
            })
            .addCase(makeOrder.rejected, (state, action) => {
                state.orderLoading = false;
                state.error = action.error.message;
            })
            .addCase(sendDiscount.pending, (state) => {
                state.discountLoading = true;
                state.error = null;
            })
            .addCase(sendDiscount.fulfilled, (state, action) => {
                state.discountLoading = false;
                state.discountReceived = true;
            })
            .addCase(sendDiscount.rejected, (state, action) => {
                state.discountLoading = false;
                state.error = action.error.message;
            });
    },
});

export const {
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    clearOrderCreated,
} = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectCartTotal = (state) => state.cart.totalAmount;
export const selectCartItemCount = (state) => state.cart.totalItems;
export const selectCartLoading = (state) => state.cart.loading;
export const selectCartError = (state) => state.cart.error;
export const selectCartOrderLoading = (state) => state.cart.orderLoading;
export const selectCartOrderCreated = (state) => state.cart.orderCreated;
export const selectCartDiscountReceived = (state) => state.cart.discountReceived;

export default cartSlice.reducer;
