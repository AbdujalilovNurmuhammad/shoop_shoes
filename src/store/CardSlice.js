import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    item: [],
};

const cardSlice = createSlice({
    name: "card",
    initialState,
    reducers: {
        // Savatga qo'shish
        addtoCard(state, action) {
            const existingItem = state.item.find(item => item.id === action.payload.id);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.item.push({ ...action.payload, quantity: 1 });
            }
        },

        // Savatdan butunlay o'chirish (Sizda shu yetishmayotgan edi)
        removeFromCard(state, action) {
            state.item = state.item.filter(item => item.id !== action.payload);
        },

        // Miqdorni oshirish
        incrementQuantity(state, action) {
            const item = state.item.find(i => i.id === action.payload);
            if (item) {
                item.quantity += 1;
            }
        },

        // Miqdorni kamaytirish
        decrementQuantity(state, action) {
            const item = state.item.find(i => i.id === action.payload);
            if (item && item.quantity > 1) {
                item.quantity -= 1;
            }
        },

        // Miqdorni qo'lda o'zgartirish (updateQuantity ham qolsin)
        updateQuantity(state, action) {
            const { id, quantity } = action.payload;
            if (quantity <= 0) {
                state.item = state.item.filter(item => item.id !== id);
            } else {
                const existingItem = state.item.find(item => item.id === id);
                if (existingItem) {
                    existingItem.quantity = quantity;
                }
            }
        },

        // Savatni tozalash
        clearCard: (state) => {
            state.item = [];
        },
    }
});

// Barcha funksiyalarni eksport qilamiz
export const { 
    addtoCard, 
    removeFromCard, 
    incrementQuantity, 
    decrementQuantity, 
    updateQuantity, 
    clearCard 
} = cardSlice.actions;

export default cardSlice.reducer;