import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: [],
    loading: false,
    orderLoading: false,
    error: null,
    totalAmount: 0,
    totalItems: 0,
};

export const makeOrder = createAsyncThunk("cart/makeOrder", async (product) => {
    const response = await fetch("/order/send", {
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

            if (existingItem) {
                existingItem.quantity += action.payload.quantity;
                state.totalItems += action.payload.quantity;
            } else {
                state.items.push({
                    ...action.payload.item,
                    quantity: action.payload.quantity,
                });
                state.totalItems += 1;
            }

            state.totalAmount += action.payload.price;
        },
        removeItem: (state, action) => {
            const index = state.items.findIndex(
                (item) => item.id === action.payload
            );
            if (index !== -1) {
                state.totalAmount -=
                    state.items[index].price * state.items[index].quantity;
                state.totalItems -= state.items[index].quantity;
                state.items.splice(index, 1);
            }
        },
        updateQuantity: (state, action) => {
            const { id, quantity } = action.payload;
            const item = state.items.find((item) => item.id === id);

            if (item) {
                const quantityDiff = quantity - item.quantity;
                state.totalAmount += item.price * quantityDiff;
                state.totalItems += quantityDiff;
                item.quantity = quantity;
            }
        },
        clearCart: (state) => {
            state.items = [];
            state.totalAmount = 0;
            state.totalItems = 0;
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
            })
            .addCase(makeOrder.rejected, (state, action) => {
                state.orderLoading = false;
                state.error = action.error.message;
            });
    },
});

export const { addItem, removeItem, updateQuantity, clearCart } =
    cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectCartTotal = (state) => state.cart.totalAmount;
export const selectCartItemCount = (state) => state.cart.totalItems;
export const selectCartLoading = (state) => state.cart.loading;
export const selectCartError = (state) => state.cart.error;

export default cartSlice.reducer;
