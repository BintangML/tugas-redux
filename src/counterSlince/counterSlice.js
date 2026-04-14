import { createSlice } from "@reduxjs/toolkit";

export const counterSlice = createSlice({
  name: 'counter',
  initialState: 0,
  reducers: {
    // Reducer untuk tambah/kurang dengan payload
    increment: (state, action) => {
      return state + (action.payload || 1);
    },
    decrement: (state, action) => {
      return state - (action.payload || 1);
    }
  },
  // Selector untuk hitung otomatis
  selectors: {
    getSafeCounter: (state) => state,
    getDoubleCounter: (state) => state * 2,
    getCounter: (state, value) => state * value
  }
});

export const { increment, decrement } = counterSlice.actions;
export const { getDoubleCounter, getCounter, getSafeCounter } = counterSlice.selectors;