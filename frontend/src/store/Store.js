import { configureStore } from "@reduxjs/toolkit";
import StoreSlice from "./StoreSlice"

const Store = configureStore({
    reducer: {
        storeSlice: StoreSlice
    }
})

export default Store