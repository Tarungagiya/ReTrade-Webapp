import { createSlice } from "@reduxjs/toolkit";

const StoreSlice = createSlice({
    name: "storeSlice",
    initialState: {
        user: null
    },
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload
        }
    }
})

export const { setUser } = StoreSlice.actions
export default StoreSlice.reducer